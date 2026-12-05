import api from './config';
import {
  Clinic,
  ClinicSearchResult,
  ClinicService,
  CreateHolidayRequest,
  CreateServiceRequest,
  Dentist,
  DentistAvailability,
  Holiday,
  UpdateClinicRequest,
} from '../types';

const clinicAPI = {
  async getClinics(): Promise<Clinic[]> {
    return api.get('/api/clinic/list/all');
  },

  async searchClinics(keywords: string): Promise<ClinicSearchResult[]> {
    try {
      // Public: anonymous visitors search from Find a clinic.
      const response = await api.post('/api/clinic/search', {
        keywords,
      }) as ClinicSearchResult[];
      return response;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get clinic details by ID
   * @param clinicId - The clinic ID
   * @returns Clinic details object
   */
  async getClinicById(clinicId: number): Promise<Clinic> {
    return api.get(`/api/clinic/${clinicId}`);
  },

  /**
   * Update clinic details
   * @param clinicId - The clinic ID
   * @param updates - The updates to apply to the clinic
   * @returns Updated clinic details object
   */
  async updateClinic(clinicId: number, updates: UpdateClinicRequest): Promise<Clinic> {
    return api.put(`/api/clinic/${clinicId}`, updates);
  },

  // Schedule Management API Methods

  /**
   * Get dentist availability for a date range
   * @param dentistId - The dentist's user ID
   * @param startDate - Start date in YYYY-MM-DD format
   * @param endDate - End date in YYYY-MM-DD format
   * @returns Array of availability objects
   */
  async getDentistAvailability(
    dentistId: number,
    startDate: string,
    endDate: string,
  ): Promise<DentistAvailability[]> {
    return api.get(`/api/appointment/availability/dentist/${dentistId}`, {
      params: { startDate, endDate },
    });
  },

  /**
   * Create new availability slots
   * @param availabilityData - Availability data object
   * @returns Array of created availability objects (one per created date)
   */
  async createAvailability(availabilityData: {
    dentistId: number;
    clinicId: number;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    isRecurring: boolean;
    effectiveFrom: string;
    effectiveUntil: string;
  }): Promise<DentistAvailability[]> {
    return api.post('/api/appointment/availability', availabilityData);
  },

  /**
   * Block an availability slot
   * @param id - Availability slot ID
   * @param reason - Reason for blocking
   * @returns Updated availability object
   */
  async blockAvailabilitySlot(id: number, reason: string): Promise<DentistAvailability> {
    return api.put(`/api/appointment/availability/${id}/block`, { reason });
  },

  /**
   * Unblock an availability slot
   * @param id - Availability slot ID
   * @returns Updated availability object
   */
  async unblockAvailabilitySlot(id: number): Promise<DentistAvailability> {
    return api.put(`/api/appointment/availability/${id}/unblock`);
  },

  /**
   * Delete an availability slot
   * @param id - Availability slot ID
   */
  async deleteAvailabilitySlot(id: number): Promise<void> {
    return api.delete(`/api/appointment/availability/${id}`);
  },

  /**
   * Get clinic dentists
   * @param clinicId - The clinic ID
   * @returns Array of dentist objects
   */
  async getClinicDentists(clinicId: number): Promise<Dentist[]> {
    return api.get(`/api/clinic/${clinicId}/dentists`);
  },

  /**
   * Get all dentists (for backward compatibility)
   * @param clinicId - Optional clinic ID to filter dentists
   * @returns Array of dentist objects
   */
  async getDentists(clinicId?: number): Promise<Dentist[]> {
    if (clinicId) {
      return this.getClinicDentists(clinicId);
    }
    return api.get('/api/clinic/dentists/all');
  },

  /**
   * Get clinic services
   * @param clinicId - Optional clinic ID to filter services
   * @returns Array of service objects
   */
  async getServices(clinicId?: number): Promise<ClinicService[]> {
    if (clinicId) {
      return api.get(`/api/clinic/service/clinic/${clinicId}`);
    }
    return api.get('/api/clinic/services/all');
  },

  /** Add a service to the clinic's catalogue (clinic admin of that clinic). */
  async createService(service: CreateServiceRequest): Promise<ClinicService> {
    return api.post('/api/clinic/service', service);
  },

  /** Remove a service; the backend deactivates it so past bookings keep their record. */
  async deleteService(serviceId: number): Promise<void> {
    return api.delete(`/api/clinic/service/${serviceId}`);
  },

  // Clinical Notes API Methods

  /**
   * One row per patient, built from the dentist's clinical notes.
   *
   * A signed note beats a draft; then the latest visit wins. A note's visit
   * date is the createdAt of the original note it amends (amendments are new
   * rows linked by parentNoteId), so a late amendment or late signature never
   * moves "last visit". Within one visit the newest version supplies the row.
   * @param dentistId - The dentist's user ID
   */
  async getDentistPatientRecords(dentistId: number): Promise<any[]> {
    const notes = (((await api.get(`/api/clinical-records/note/dentist/${dentistId}`)) as any[]) ?? [])
      .filter(Boolean);
    const byId = new Map(notes.map((note) => [note.id, note]));
    const toMillis = (value?: string | null) => {
      const parsed = Date.parse(value ?? '');
      return Number.isNaN(parsed) ? Number.NEGATIVE_INFINITY : parsed;
    };
    const visitAt = (note: any): string | undefined => {
      let root = note;
      // Bounded walk up the amendment chain, in case of malformed parent links.
      for (let i = 0; i < notes.length && byId.has(root.parentNoteId); i++) {
        root = byId.get(root.parentNoteId);
      }
      return root.createdAt;
    };
    const rank = (note: any) => [
      note.isDraft !== true && note.signedAt ? 1 : 0,
      toMillis(visitAt(note)),
      toMillis(note.createdAt),
    ];
    const isNewer = (a: any, b: any) => {
      const [ra, rb] = [rank(a), rank(b)];
      const i = ra.findIndex((value, index) => value !== rb[index]);
      return i !== -1 && ra[i] > rb[i];
    };

    const latest = new Map<string, any>();
    notes.forEach((note, index) => {
      const key = note.patientId != null ? `patient:${note.patientId}` : `note:${note.id ?? index}`;
      const current = latest.get(key);
      if (!current || isNewer(note, current)) {
        latest.set(key, note);
      }
    });

    return Array.from(latest.values()).map((note) => ({
      id: note.patientId ?? note.id,
      patientName: note.patientName,
      lastVisit: visitAt(note)?.slice(0, 10),
      treatment: note.treatmentPerformed ?? note.diagnosis,
    }));
  },

  /**
   * Get patient records for a specific clinic
   * @param clinicId - The clinic ID
   * @returns Array of patient record objects
   */
  async getClinicPatientRecords(clinicId: number): Promise<any[]> {
    return api.get(`/api/clinic/${clinicId}/patients`);
  },

  // Holiday Management API Methods (clinic-service /clinic/{clinicId}/holidays)

  /** All holidays for a clinic; a recurring one shows its next date. */
  async getClinicHolidays(clinicId: number): Promise<Holiday[]> {
    return api.get(`/api/clinic/${clinicId}/holidays`);
  },

  /** Holidays in the next 30 days, soonest first. */
  async getUpcomingHolidays(clinicId: number): Promise<Holiday[]> {
    return api.get(`/api/clinic/${clinicId}/holidays/upcoming`);
  },

  async createHoliday(clinicId: number, holidayData: CreateHolidayRequest): Promise<Holiday> {
    return api.post(`/api/clinic/${clinicId}/holidays`, holidayData);
  },

  async updateHoliday(clinicId: number, holidayId: number, holidayData: CreateHolidayRequest): Promise<Holiday> {
    return api.put(`/api/clinic/${clinicId}/holidays/${holidayId}`, holidayData);
  },

  async deleteHoliday(clinicId: number, holidayId: number): Promise<void> {
    return api.delete(`/api/clinic/${clinicId}/holidays/${holidayId}`);
  },

  // Working Hours Management API Methods

};

export default clinicAPI;
