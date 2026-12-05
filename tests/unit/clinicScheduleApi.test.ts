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
    expect((clinicAPI as Record<string, unknown>).getDentistAvailabilityByDate).toBeUndefined();
    expect((clinicAPI as Record<string, unknown>).getAvailableSlots).toBeUndefined();
  });

  it('createAvailabilitySlot returns first created slot', async () => {
    const firstSlot = {
      id: 101,
      dentistId: 84,
      clinicId: 7,
      date: '2026-08-03',
      dayOfWeek: 1,
      dayName: 'Monday',
      startTime: '09:00',
      endTime: '17:00',
      isBlocked: false,
      isActive: true,
      isRecurring: true,
      effectiveFrom: '2026-08-03',
      effectiveUntil: '2026-08-17',
    };
    const secondSlot = {
      ...firstSlot,
      id: 102,
      date: '2026-08-10',
    };
    mocks.post.mockResolvedValueOnce([firstSlot, secondSlot]);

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
    expect(created).toEqual(firstSlot);
  });

  it('dentist patient records map clinical notes', async () => {
    mocks.get.mockResolvedValueOnce([
      {
        id: 501,
        patientId: 12,
        patientName: 'Alice Ng',
        diagnosis: 'Caries',
        treatmentPerformed: 'Composite filling',
        createdAt: '2026-08-01T09:00:00Z',
        signedAt: '2026-08-02T14:30:00Z',
      },
      {
        id: 502,
        patientId: 13,
        patientName: 'Bob Lee',
        diagnosis: 'Gingivitis',
        treatmentPerformed: null,
        createdAt: '2026-08-05T11:15:00Z',
        signedAt: null,
      },
    ]);

    const records = await clinicAPI.getDentistPatientRecords(84);

    expect(mocks.get).toHaveBeenCalledWith('/api/clinical-records/note/dentist/84');
    expect(records).toEqual([
      {
        id: 501,
        patientName: 'Alice Ng',
        lastVisit: '2026-08-02',
        treatment: 'Composite filling',
      },
      {
        id: 502,
        patientName: 'Bob Lee',
        lastVisit: '2026-08-05',
        treatment: 'Gingivitis',
      },
    ]);
  });

  it('dentist patient records keep one row per patient with the latest note date', async () => {
    mocks.get.mockResolvedValueOnce([
      {
        id: 501,
        patientId: 12,
        patientName: 'Alice Ng',
        diagnosis: 'Caries',
        treatmentPerformed: 'Scale and clean',
        isDraft: false,
        createdAt: '2026-08-05T09:00:00Z',
        signedAt: '2026-08-05T10:00:00Z',
      },
      {
        id: 503,
        patientId: 12,
        patientName: 'Alice Ng',
        diagnosis: 'Fracture',
        treatmentPerformed: 'Composite filling',
        isDraft: false,
        createdAt: '2026-08-01T09:00:00Z',
        signedAt: '2026-08-12T16:00:00Z',
      },
      {
        id: 504,
        patientId: 13,
        patientName: 'Bob Lee',
        diagnosis: 'Sensitivity',
        treatmentPerformed: null,
        isDraft: true,
        createdAt: '2026-08-01T11:00:00Z',
        signedAt: null,
      },
      {
        id: 505,
        patientId: 13,
        patientName: 'Bob Lee',
        diagnosis: 'Gingivitis',
        treatmentPerformed: null,
        isDraft: true,
        createdAt: '2026-08-07T11:00:00Z',
        signedAt: null,
      },
    ]);

    const records = await clinicAPI.getDentistPatientRecords(84);

    expect(records).toEqual([
      {
        id: 503,
        patientName: 'Alice Ng',
        lastVisit: '2026-08-12',
        treatment: 'Composite filling',
      },
      {
        id: 505,
        patientName: 'Bob Lee',
        lastVisit: '2026-08-07',
        treatment: 'Gingivitis',
      },
    ]);
  });

  it('dentist patient records ignore newer drafts when computing lastVisit', async () => {
    mocks.get.mockResolvedValueOnce([
      {
        id: 504,
        patientId: 12,
        patientName: 'Alice Ng',
        diagnosis: 'Follow-up check',
        treatmentPerformed: 'Pending crown review',
        isDraft: true,
        createdAt: '2026-08-20T09:00:00Z',
        signedAt: null,
      },
      {
        id: 506,
        patientId: 12,
        patientName: 'Alice Ng',
        diagnosis: 'Follow-up check',
        treatmentPerformed: 'Marked draft even with signedAt',
        isDraft: true,
        createdAt: '2026-08-21T09:00:00Z',
        signedAt: '2026-08-21T10:00:00Z',
      },
      {
        id: 501,
        patientId: 12,
        patientName: 'Alice Ng',
        diagnosis: 'Caries',
        treatmentPerformed: 'Composite filling',
        isDraft: false,
        createdAt: '2026-08-01T09:00:00Z',
        signedAt: '2026-08-02T14:30:00Z',
      },
    ]);

    const records = await clinicAPI.getDentistPatientRecords(84);

    expect(records).toEqual([
      {
        id: 501,
        patientName: 'Alice Ng',
        lastVisit: '2026-08-02',
        treatment: 'Composite filling',
      },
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
        nextAppointment: '2026-09-01',
      },
    ];
    mocks.get.mockResolvedValueOnce(patients);

    const result = await clinicAPI.getClinicPatientRecords(7);

    expect(mocks.get).toHaveBeenCalledWith('/api/clinic/7/patients');
    expect(result).toEqual(patients);
  });
});
