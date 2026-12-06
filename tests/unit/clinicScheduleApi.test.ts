import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  put: vi.fn(),
  post: vi.fn(),
  delete: vi.fn(),
}));

vi.mock('../../src/services/config', () => ({
  default: mocks,
}));

import clinicAPI from '../../src/services/clinic';
import { createAvailabilitySlot } from '../../src/hooks/schedule/scheduleApi';

const note = (overrides: Record<string, unknown>) => ({
  patientId: 12,
  patientName: 'Alice Ng',
  diagnosis: 'Caries',
  treatmentPerformed: null,
  isDraft: false,
  parentNoteId: null,
  signedAt: null,
  ...overrides,
});

describe('clinic schedule and patient API routes', () => {
  beforeEach(() => Object.values(mocks).forEach((fn) => fn.mockReset()));

  it('availability calls target appointment-service', async () => {
    const payload = {
      dentistId: 84,
      clinicId: 7,
      dayOfWeek: 1,
      startTime: '09:00',
      endTime: '17:00',
      isRecurring: false,
      effectiveFrom: '2026-08-03',
      effectiveUntil: '2026-08-03',
    };

    mocks.get.mockResolvedValueOnce([]);
    mocks.post.mockResolvedValueOnce([]);
    mocks.put.mockResolvedValue({});
    mocks.delete.mockResolvedValueOnce(undefined);

    await clinicAPI.getDentistAvailability(84, '2026-08-01', '2026-08-31');
    await clinicAPI.createAvailability(payload);
    await clinicAPI.blockAvailabilitySlot(12, 'Annual leave');
    await clinicAPI.unblockAvailabilitySlot(12);
    await clinicAPI.deleteAvailabilitySlot(12);

    expect(mocks.get).toHaveBeenCalledWith('/api/appointment/availability/dentist/84', {
      params: { startDate: '2026-08-01', endDate: '2026-08-31' },
    });
    expect(mocks.post).toHaveBeenCalledWith('/api/appointment/availability', payload);
    expect(mocks.put).toHaveBeenCalledWith('/api/appointment/availability/12/block', {
      reason: 'Annual leave',
    });
    expect(mocks.put).toHaveBeenCalledWith('/api/appointment/availability/12/unblock');
    expect(mocks.delete).toHaveBeenCalledWith('/api/appointment/availability/12');
  });

  it('createAvailabilitySlot returns the first created slot with flag defaults', async () => {
    const firstSlot = {
      id: 101,
      dentistId: 84,
      clinicId: 7,
      date: '2026-08-03',
      dayOfWeek: 1,
      dayName: 'MONDAY',
      startTime: '09:00:00',
      endTime: '17:00:00',
      isRecurring: false,
      effectiveFrom: '2026-08-03',
      effectiveUntil: '2026-08-03',
    };
    mocks.post.mockResolvedValueOnce([firstSlot, { ...firstSlot, id: 102, date: '2026-08-10' }]);

    const created = await createAvailabilitySlot(
      { id: 84, clinicId: 7 },
      {
        dayOfWeek: 1,
        startTime: '09:00',
        endTime: '17:00',
        isRecurring: true,
        effectiveFrom: '2026-08-03',
        effectiveUntil: '2026-08-17',
      },
    );

    expect(mocks.post).toHaveBeenCalledWith(
      '/api/appointment/availability',
      expect.objectContaining({
        dentistId: 84,
        clinicId: 7,
        dayOfWeek: 1,
        startTime: '09:00',
        endTime: '17:00',
        isRecurring: true,
        effectiveFrom: '2026-08-03',
        effectiveUntil: '2026-08-17',
      }),
    );
    expect(created).toEqual({ ...firstSlot, isBlocked: false, isActive: true });
  });

  it('createAvailabilitySlot rejects when nothing was created', async () => {
    mocks.post.mockResolvedValueOnce([]);

    await expect(createAvailabilitySlot({ id: 84, clinicId: 7 }, {})).rejects.toThrow(
      'No availability slot created',
    );
  });

  it('dentist patient records give one row per patient dated by visit, not signature', async () => {
    mocks.get.mockResolvedValueOnce([
      // Alice: 08-01 visit signed late (08-12) must not beat the 08-05 visit.
      note({
        id: 503,
        treatmentPerformed: 'Composite filling',
        createdAt: '2026-08-01T09:00:00',
        signedAt: '2026-08-12T16:00:00',
      }),
      note({
        id: 501,
        treatmentPerformed: 'Scale and clean',
        createdAt: '2026-08-05T09:00:00',
        signedAt: '2026-08-05T10:00:00',
      }),
      // Bob: drafts only, so the latest draft supplies the row.
      note({ id: 504, patientId: 13, patientName: 'Bob Lee', isDraft: true, createdAt: '2026-08-01T11:00:00' }),
      note({
        id: 505,
        patientId: 13,
        patientName: 'Bob Lee',
        diagnosis: 'Gingivitis',
        isDraft: true,
        createdAt: '2026-08-07T11:00:00',
      }),
    ]);

    const records = await clinicAPI.getDentistPatientRecords(84);

    expect(mocks.get).toHaveBeenCalledWith('/api/clinical-records/note/dentist/84');
    expect(records).toEqual([
      { id: 12, patientName: 'Alice Ng', lastVisit: '2026-08-05', treatment: 'Scale and clean' },
      { id: 13, patientName: 'Bob Lee', lastVisit: '2026-08-07', treatment: 'Gingivitis' },
    ]);
  });

  it('dentist patient records prefer a signed note over newer drafts', async () => {
    mocks.get.mockResolvedValueOnce([
      note({ id: 504, treatmentPerformed: 'Pending crown review', isDraft: true, createdAt: '2026-08-20T09:00:00' }),
      // Marked draft even though signedAt is set: still a draft.
      note({
        id: 506,
        treatmentPerformed: 'Draft with signedAt',
        isDraft: true,
        createdAt: '2026-08-21T09:00:00',
        signedAt: '2026-08-21T10:00:00',
      }),
      note({
        id: 501,
        treatmentPerformed: 'Composite filling',
        createdAt: '2026-08-01T09:00:00',
        signedAt: '2026-08-02T14:30:00',
      }),
    ]);

    expect(await clinicAPI.getDentistPatientRecords(84)).toEqual([
      { id: 12, patientName: 'Alice Ng', lastVisit: '2026-08-01', treatment: 'Composite filling' },
    ]);
  });

  it('dentist patient records keep the original visit date for amendments', async () => {
    mocks.get.mockResolvedValueOnce([
      // Alice: one visit, amended later; the amendment's content wins, dated by the visit.
      note({ id: 601, treatmentPerformed: 'Filling', createdAt: '2026-08-01T09:00:00', signedAt: '2026-08-01T10:00:00' }),
      note({
        id: 602,
        parentNoteId: 601,
        treatmentPerformed: 'Filling (amended)',
        createdAt: '2026-08-15T09:00:00',
        signedAt: '2026-08-15T10:00:00',
      }),
      // Bob: a late amendment of an old visit must not beat a newer visit.
      note({ id: 701, patientId: 13, patientName: 'Bob Lee', treatmentPerformed: 'Extraction', createdAt: '2026-08-02T09:00:00', signedAt: '2026-08-02T10:00:00' }),
      note({ id: 703, patientId: 13, patientName: 'Bob Lee', treatmentPerformed: 'Check-up', createdAt: '2026-08-10T09:00:00', signedAt: '2026-08-10T10:00:00' }),
      note({
        id: 702,
        patientId: 13,
        patientName: 'Bob Lee',
        parentNoteId: 701,
        treatmentPerformed: 'Extraction (amended)',
        createdAt: '2026-08-20T09:00:00',
        signedAt: '2026-08-20T10:00:00',
      }),
    ]);

    expect(await clinicAPI.getDentistPatientRecords(84)).toEqual([
      { id: 12, patientName: 'Alice Ng', lastVisit: '2026-08-01', treatment: 'Filling (amended)' },
      { id: 13, patientName: 'Bob Lee', lastVisit: '2026-08-10', treatment: 'Check-up' },
    ]);
  });

  it('clinic patient records use clinic patients endpoint', async () => {
    const patients = [
      {
        id: 12,
        name: 'Alice Ng',
        phone: '0400111222',
        email: 'alice@example.com',
        address: '1 Main St',
        dateOfBirth: '1990-01-02',
        healthHistory: 'None',
        lastVisit: '2026-08-02',
        nextAppointment: '2026-09-01T10:00:00',
      },
    ];
    mocks.get.mockResolvedValueOnce(patients);

    const result = await clinicAPI.getClinicPatientRecords(7);

    expect(mocks.get).toHaveBeenCalledWith('/api/clinic/7/patients');
    expect(result).toEqual(patients);
  });
});
