import { expect, type Locator, type Page, type Route, test } from '@playwright/test';
import { mockAuthenticatedSession, type MockUser } from './support/authenticatedSession';

interface MockSlot {
  id: number;
  dentistId: number;
  clinicId: number;
  date: string;
  dayOfWeek: number;
  dayName: string;
  startTime: string;
  endTime: string;
  isBlocked: boolean;
  blockReason: string | null;
  isActive: boolean;
  isRecurring: boolean;
  effectiveFrom: string;
  effectiveUntil: string;
}

const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

const dentistUser: MockUser = {
  id: 7,
  email: 'dentist7@test.com',
  firstName: 'Dr. Jane',
  lastName: 'Smith',
  roles: ['DENTIST'],
  isEmailVerified: true,
  isActive: true,
  clinicId: 3,
  clinicName: 'Test Clinic',
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
};

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseLocalDate(ymd: string): Date {
  const [year, month, day] = ymd.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function jsonEnvelope(dataObject: unknown, message?: string) {
  return {
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({
      success: true,
      ...(message !== undefined ? { message } : {}),
      dataObject,
    }),
  };
}

function notFoundResponse() {
  return {
    status: 404,
    contentType: 'application/json',
    body: JSON.stringify({ success: false, message: 'Slot not found' }),
  };
}

function buildMockSlot(params: {
  id: number;
  dentistId: number;
  clinicId: number;
  date: Date;
  startTime: string;
  endTime: string;
}): MockSlot {
  const dateStr = formatLocalDate(params.date);
  const dayOfWeek = params.date.getDay();
  return {
    id: params.id,
    dentistId: params.dentistId,
    clinicId: params.clinicId,
    date: dateStr,
    dayOfWeek,
    dayName: DAYS_OF_WEEK[dayOfWeek].toUpperCase(),
    startTime: params.startTime,
    endTime: params.endTime,
    isBlocked: false,
    blockReason: null,
    isActive: true,
    isRecurring: false,
    effectiveFrom: dateStr,
    effectiveUntil: dateStr,
  };
}

async function setTimePickerValue(
  page: Page,
  timeGroup: Locator,
  hours: string,
  minutes: string,
  meridiem: 'AM' | 'PM',
): Promise<void> {
  const sections: Array<[name: string, input: string, expected: string]> = [
    ['Hours', hours, hours],
    ['Minutes', minutes, minutes],
    ['Meridiem', meridiem === 'PM' ? 'p' : 'a', meridiem],
  ];
  for (const [name, input, expected] of sections) {
    const spinbutton = timeGroup.getByRole('spinbutton', { name });
    await spinbutton.click();
    await page.keyboard.type(input);
    await expect(spinbutton).toHaveText(expected);
  }
}

test.describe('Dentist schedule management', () => {
  test('loads seeded availability, creates a weekly slot, blocks, unblocks, and deletes it', async ({ page }) => {
    // Pin browser clock to a fixed midday local date-time so Node and browser agree without midnight drift.
    const fixedNow = new Date(2026, 5, 10, 12, 0, 0);
    await page.clock.setFixedTime(fixedNow);

    const todayStr = formatLocalDate(fixedNow);
    const todayDow = fixedNow.getDay();
    const todayDayLabel = DAYS_OF_WEEK[todayDow];
    const monthRange = { startDate: '2026-06-01', endDate: '2026-06-30' };

    let nextSlotId = 201;
    const slots: MockSlot[] = [
      buildMockSlot({
        id: 101,
        dentistId: dentistUser.id,
        clinicId: dentistUser.clinicId,
        date: fixedNow,
        startTime: '09:00:00',
        endTime: '12:00:00',
      }),
    ];

    const unexpectedApiCalls: string[] = [];
    let availabilityReads = 0;
    const createBodies: Array<Record<string, unknown>> = [];
    const blockCalls: Array<{ id: number; body: Record<string, unknown> }> = [];
    const unblockCalls: number[] = [];
    const deleteCalls: number[] = [];

    // Catch-all registered first (lowest priority): any unmatched /api/* request fails the test.
    await page.route(
      (url) => new URL(url).pathname.startsWith('/api/'),
      async (route) => {
        unexpectedApiCalls.push(`${route.request().method()} ${route.request().url()}`);
        await route.abort();
      },
    );

    await mockAuthenticatedSession(page, dentistUser);

    await page.route('**/api/notification/user/7/unread-count', async (route) => {
      await route.fulfill(jsonEnvelope({ count: 0 }));
    });

    const handleAvailabilityRoute = async (route: Route) => {
      const request = route.request();
      const method = request.method();
      const url = new URL(request.url());
      const path = url.pathname;

      if (method === 'GET' && path === '/api/appointment/availability/dentist/7') {
        expect({
          startDate: url.searchParams.get('startDate'),
          endDate: url.searchParams.get('endDate'),
        }, 'Availability GET must cover the full month').toEqual(monthRange);
        availabilityReads += 1;

        const matching = slots.filter((slot) =>
          slot.dentistId === 7 &&
          slot.date >= monthRange.startDate &&
          slot.date <= monthRange.endDate
        );
        await route.fulfill(jsonEnvelope(matching));
        return;
      }

      if (method === 'POST' && path === '/api/appointment/availability') {
        const body = request.postDataJSON() as Record<string, unknown>;
        createBodies.push(body);

        if (!body.isRecurring) {
          await route.fulfill({
            status: 400,
            contentType: 'application/json',
            body: JSON.stringify({
              success: false,
              message: 'Expected recurring availability request',
            }),
          });
          return;
        }

        const targetDow = Number(body.dayOfWeek);
        const start = parseLocalDate(String(body.effectiveFrom));
        const end = parseLocalDate(String(body.effectiveUntil));
        const created: MockSlot[] = [];

        const cursor = new Date(start);
        while (cursor <= end) {
          if (cursor.getDay() === targetDow) {
            created.push(
              buildMockSlot({
                id: nextSlotId++,
                dentistId: Number(body.dentistId),
                clinicId: Number(body.clinicId),
                date: cursor,
                startTime: String(body.startTime),
                endTime: String(body.endTime),
              }),
            );
          }
          cursor.setDate(cursor.getDate() + 1);
        }

        slots.push(...created);
        await route.fulfill(jsonEnvelope(created, 'Availability created'));
        return;
      }

      const blockMatch = path.match(/^\/api\/appointment\/availability\/(\d+)\/block$/);
      if (method === 'PUT' && blockMatch) {
        const id = Number(blockMatch[1]);
        expect(await request.headerValue('content-type'), 'Block request must send JSON').toMatch(
          /^application\/json(?:\s*;|$)/i,
        );
        const body = request.postDataJSON() as Record<string, unknown>;
        blockCalls.push({ id, body });

        const target = slots.find((slot) => slot.id === id);
        if (!target) {
          await route.fulfill(notFoundResponse());
          return;
        }
        target.isBlocked = true;
        target.isActive = false;
        target.blockReason = String(body.reason ?? '');
        await route.fulfill(jsonEnvelope(target, 'Slot blocked'));
        return;
      }

      const unblockMatch = path.match(/^\/api\/appointment\/availability\/(\d+)\/unblock$/);
      if (method === 'PUT' && unblockMatch) {
        const id = Number(unblockMatch[1]);
        unblockCalls.push(id);

        const target = slots.find((slot) => slot.id === id);
        if (!target) {
          await route.fulfill(notFoundResponse());
          return;
        }
        target.isBlocked = false;
        target.isActive = true;
        target.blockReason = null;
        await route.fulfill(jsonEnvelope(target, 'Slot unblocked'));
        return;
      }

      const deleteMatch = path.match(/^\/api\/appointment\/availability\/(\d+)$/);
      if (method === 'DELETE' && deleteMatch) {
        const id = Number(deleteMatch[1]);
        deleteCalls.push(id);

        const index = slots.findIndex((slot) => slot.id === id);
        if (index === -1) {
          await route.fulfill(notFoundResponse());
          return;
        }
        slots.splice(index, 1);
        await route.fulfill(jsonEnvelope(null, 'Slot deleted'));
        return;
      }

      unexpectedApiCalls.push(`${method} ${request.url()}`);
      await route.abort();
    };

    await page.route('**/api/appointment/availability', handleAvailabilityRoute);
    await page.route('**/api/appointment/availability/**', handleAvailabilityRoute);

    // 1. Open /schedule and verify initial GET + seeded slot visibility
    await page.goto('/schedule');

    await expect(page.getByRole('heading', { name: 'Your availability' })).toBeVisible();
    const seededSlotChip = page.getByRole('button', { name: '9:00 AM - 12:00 PM', exact: true });
    const seededSlotCalendarEvent = page.locator('.rbc-event').filter({
      hasText: '9:00 AM - 12:00 PM',
    });
    await expect(seededSlotChip).toBeVisible();
    await expect(seededSlotCalendarEvent).toBeVisible();
    expect(availabilityReads).toBeGreaterThan(0);

    // 2. Create a weekly slot through the Add Availability dialog and verify across reload
    await page.getByRole('button', { name: 'Add availability' }).click();
    const addDialog = page.getByRole('dialog', { name: 'Add Availability Slot' });
    await expect(addDialog).toBeVisible();
    await expect(addDialog.getByRole('radio', { name: 'Recurring (weekly)' })).toBeChecked();

    await addDialog.getByRole('combobox').click();
    await page.getByRole('option', { name: todayDayLabel, exact: true }).click();

    await setTimePickerValue(
      page,
      addDialog.getByRole('group', { name: 'Start time' }),
      '02',
      '00',
      'PM',
    );
    await setTimePickerValue(
      page,
      addDialog.getByRole('group', { name: 'End time' }),
      '04',
      '00',
      'PM',
    );

    const createRequestPromise = page.waitForRequest(
      (req) => req.url().endsWith('/api/appointment/availability') && req.method() === 'POST',
    );
    await addDialog.getByRole('button', { name: 'Create availability' }).click();
    await createRequestPromise;

    await expect(addDialog).not.toBeVisible();
    const newSlotChip = page.getByRole('button', { name: '2:00 PM - 4:00 PM', exact: true });
    await expect(newSlotChip).toBeVisible();
    expect(createBodies).toHaveLength(1);
    expect(createBodies[0]).toMatchObject({
      dentistId: 7,
      clinicId: 3,
      isRecurring: true,
      dayOfWeek: todayDow,
      startTime: '14:00:00',
      endTime: '16:00:00',
      effectiveFrom: todayStr,
      effectiveUntil: '2026-09-10',
    });

    const getCountBeforeReload = availabilityReads;
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Your availability' })).toBeVisible();
    await expect(seededSlotChip).toBeVisible();
    await expect(newSlotChip).toBeVisible();
    expect(availabilityReads).toBeGreaterThan(getCountBeforeReload);

    // Check the following Wednesday after reload, then return to the first occurrence.
    await page.getByRole('button', { name: 'Week' }).click();
    const newSlotCalendarEvent = page.locator('.rbc-event').filter({
      hasText: '2:00 PM - 4:00 PM',
    });
    await page.getByRole('button', { name: 'Next', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Wednesday, June 17, 2026' })).toBeVisible();
    await expect(newSlotChip).toBeVisible();
    await expect(newSlotCalendarEvent).toContainText('Available');

    await page.getByRole('button', { name: 'Today', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Wednesday, June 10, 2026' })).toBeVisible();
    await expect(newSlotCalendarEvent).toContainText('Available');

    // 3. Block the newly created slot with reason "Staff meeting"
    await newSlotChip.click();
    await page.getByRole('menuitem', { name: 'Block' }).click();

    const blockDialog = page.getByRole('dialog', { name: 'Block Availability Slot' });
    await expect(blockDialog).toBeVisible();
    await blockDialog.getByLabel('Reason for blocking').fill('Staff meeting');
    await blockDialog.getByRole('button', { name: 'Block slot' }).click();

    await expect(blockDialog).not.toBeVisible();
    await expect(newSlotCalendarEvent).toContainText('Blocked');
    expect(blockCalls).toEqual([{ id: 201, body: { reason: 'Staff meeting' } }]);

    // 4. Unblock the slot
    await newSlotChip.click();
    await page.getByRole('menuitem', { name: 'Unblock' }).click();

    await expect(newSlotCalendarEvent).toContainText('Available');
    await expect(newSlotCalendarEvent).not.toContainText('Blocked');
    expect(unblockCalls).toEqual([201]);

    // 5. Cancel once without deleting, then reopen and confirm.
    await newSlotChip.click();
    await page.getByRole('menuitem', { name: 'Delete' }).click();

    const deleteDialog = page.getByRole('dialog', { name: 'Delete availability slot' });
    await deleteDialog.getByRole('button', { name: 'Cancel' }).click();
    await expect(deleteDialog).not.toBeVisible();
    expect(deleteCalls, 'Cancel must leave the slot untouched').toEqual([]);
    await expect(newSlotChip).toBeVisible();
    await expect(newSlotCalendarEvent).toContainText('Available');

    await newSlotChip.click();
    await page.getByRole('menuitem', { name: 'Delete' }).click();
    await expect(deleteDialog).toBeVisible();
    expect(deleteCalls, 'No DELETE before confirmation').toEqual([]);
    await deleteDialog.getByRole('button', { name: 'Delete' }).click();

    await expect(deleteDialog).not.toBeVisible();
    await expect(newSlotChip).toHaveCount(0);
    await expect(newSlotCalendarEvent).toHaveCount(0);
    await expect(seededSlotChip).toBeVisible();
    await expect(seededSlotCalendarEvent).toContainText('Available');
    expect(deleteCalls).toEqual([201]);

    expect(unexpectedApiCalls, 'Unexpected /api/** requests').toEqual([]);
  });
});
