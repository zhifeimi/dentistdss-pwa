/**
 * Copy for the clinic-facing pages (/for-clinics and its feature pages). It
 * describes only features that exist in the app today; see the dashboard
 * routes in src/utils/dashboard/roleConfig.tsx. No pricing or customer claims
 * until they are real and approved.
 */

export interface FeatureSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface FeatureFaq {
  question: string;
  answer: string;
}

export interface ClinicFeature {
  slug: 'online-booking' | 'ai-receptionist' | 'patient-records' | 'staff-roles';
  /** Short name for links and cards. */
  name: string;
  /** One line for the hub's feature cards. */
  summary: string;
  /** <title> text before " | DentistDSS". */
  seoTitle: string;
  description: string;
  heading: string;
  intro: string;
  sections: FeatureSection[];
  faqs: FeatureFaq[];
}

export const FOR_CLINICS_PATH = '/for-clinics';
export const featurePath = (feature: Pick<ClinicFeature, 'slug'>) =>
  `${FOR_CLINICS_PATH}/${feature.slug}`;

export const FOR_CLINICS_HUB = {
  seoTitle: 'Dental Practice Software with Online Booking',
  description:
    'Online booking, dentist schedules, patient records, and an AI receptionist in one workspace for Australian dental practices. Register your clinic today.',
  heading: 'Calm practice software for your whole clinic',
  intro:
    'Online booking, dentist schedules, patient records, and an AI receptionist in one browser workspace built for your whole dental team.',
  steps: [
    {
      title: 'Register your clinic',
      text: 'A clinic admin creates your practice account. The DentistDSS team reviews each new clinic before it goes live.',
    },
    {
      title: 'Bring in your team',
      text: 'Dentists and receptionists sign up, select your clinic, and verify their email. You approve every account.',
    },
    {
      title: 'Set clinic hours',
      text: 'Add opening hours, public holidays, and closures. Each dentist publishes the appointment times they can see patients.',
    },
    {
      title: 'Receive bookings',
      text: 'Patients find your clinic, pick a dentist and an open time, and share their reason for visiting before they arrive.',
    },
  ],
  browser:
    'DentistDSS runs in the browser on desktops, tablets, and phones, and installs like a native app. There is no local server or clinic software to maintain.',
};

export const CLINIC_FEATURES: readonly ClinicFeature[] = [
  {
    slug: 'online-booking',
    name: 'Online booking',
    summary: 'Patients book only the open times your dentists publish, and your front desk confirms each request.',
    seoTitle: 'Online Booking Software for Dental Clinics',
    description:
      'Let patients book open appointment times with your dentists online. Manage clinic hours, closures, and dentist availability in one place.',
    heading: 'Online booking built around your schedule',
    intro:
      'Patients search for your clinic, choose a dentist and an open time, and share why they are visiting. Your team sees every request straight away and confirms it without a phone call.',
    sections: [
      {
        heading: 'Patients book only the times you open',
        paragraphs: [
          'Each dentist publishes the slots they can see patients and can block time back whenever plans change, with a recorded reason. Patients only see times that are genuinely free.',
        ],
        bullets: [
          'Clinic opening hours configured day by day',
          'Public holidays and closures that prevent bookings on shut days',
          'Individual dentist availability so patients choose who they see',
        ],
      },
      {
        heading: 'Know why each patient is coming',
        paragraphs: [
          'The booking form captures the service type, visit reason, and any symptoms alongside contact details and an optional emergency contact. Your dentist has clear context before the patient enters the room.',
        ],
      },
      {
        heading: 'Every appointment in one view',
        paragraphs: [
          'Receptionists and dentists view appointments in a list or on a calendar and search by patient or service. New bookings arrive as requests that your team confirms, reschedules, or cancels with a recorded reason. After the visit, mark the appointment complete or record a no-show.',
        ],
      },
      {
        heading: 'Found by patients searching nearby',
        paragraphs: [
          'Clinics that opt into the public directory appear in DentistDSS clinic search, where patients compare local practices on a map by suburb, clinic name, or treatment before booking.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do patients need an account to book?',
        answer:
          'Yes. Patients sign up with their email or Google account before booking, so your clinic has accurate contact details and patients can view or manage their visits.',
      },
      {
        question: 'Is a booking confirmed straight away?',
        answer:
          'New bookings arrive as requests. A receptionist or dentist confirms each one, or reschedules it if the requested slot no longer suits the clinic.',
      },
      {
        question: 'Can we stop bookings on public holidays?',
        answer: 'Yes. Add holidays and clinic closures in your settings, and patients will not be able to book on those days.',
      },
    ],
  },
  {
    slug: 'ai-receptionist',
    name: 'AI receptionist',
    summary: 'Dentabot answers routine patient questions day and night so your reception desk stays focused.',
    seoTitle: 'AI Receptionist for Dental Clinics',
    description:
      'Dentabot answers patient questions about appointments, opening hours, and services at any hour, and helps patients decide when to book a visit.',
    heading: 'An AI receptionist for your front desk',
    intro:
      'Dentabot is the DentistDSS assistant. It answers routine patient questions around the clock so your team spends less time on repetitive calls and more time with patients in the clinic.',
    sections: [
      {
        heading: 'Answers routine questions at any hour',
        paragraphs: [
          'Patients ask about appointments, opening hours, and services in their own words from the DentistDSS website or their patient dashboard.',
        ],
      },
      {
        heading: 'Helps patients decide when to book',
        paragraphs: [
          'In symptom check, patients describe what they are experiencing. Dentabot outlines common causes, suggests safe self-care, and explains when it is time to book a dental visit.',
          'Dentabot provides general information rather than a diagnosis. For severe pain, swelling, or bleeding that will not stop, it advises patients to contact a clinic or emergency service straight away.',
        ],
      },
      {
        heading: 'Focused AI tools for dentists',
        paragraphs: ['Dentists also have two assistants inside their dashboard:'],
        bullets: [
          'Note summaries: paste appointment or clinical notes to generate a structured summary you review before using',
          'Clinical assistant: ask about symptoms, treatment options, and clinical guidance to weigh alongside your own clinical judgement',
        ],
      },
      {
        heading: 'Built with privacy controls',
        paragraphs: [
          'AI requests run through DentistDSS servers rather than directly from a patient browser, and no AI provider key is ever exposed to the browser. Our privacy policy explains what is shared and why.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does Dentabot replace our receptionist?',
        answer:
          'No. It handles routine questions so your reception team can focus on patients in the clinic. Your staff still review and confirm every booking.',
      },
      {
        question: 'Can Dentabot diagnose patients?',
        answer:
          'No. It provides general dental information and guidance on when to see a dentist. It never replaces an in-person clinical examination.',
      },
      {
        question: 'Where do patient questions go?',
        answer:
          'Questions are sent from DentistDSS servers to the AI service rather than directly from the patient browser. Our privacy policy explains what is shared and why.',
      },
    ],
  },
  {
    slug: 'patient-records',
    name: 'Patient records',
    summary: 'Visit history and clinical notes for every patient, organised by role and ready before each visit.',
    seoTitle: 'Dental Patient Records Software',
    description:
      'Keep visit history and clinical notes in one place for treating dentists, while giving patients clear access to their own treatment records.',
    heading: 'Patient records ready before every visit',
    intro:
      "DentistDSS keeps each patient's visit history and clinical notes together, so the dentist seeing them today has clear context from previous appointments.",
    sections: [
      {
        heading: 'Visit history and notes in one place',
        paragraphs: [
          'Dentists see the patients they have treated alongside visit history and notes from each appointment, instead of switching between separate systems.',
        ],
      },
      {
        heading: 'Patients can review their own records',
        paragraphs: [
          'Patients read the treatment history and notes from their clinic visits inside their own dashboard, making it easier to follow the care plan you agreed.',
        ],
      },
      {
        heading: 'Plain-language summaries under clinician review',
        paragraphs: [
          'Note summaries turn clinical notes into a clear structured summary. The dentist reviews the output before using it, keeping the clinical record firmly in their hands.',
        ],
      },
      {
        heading: 'Access matched to each role',
        paragraphs: ['Every account sees only what its role requires:'],
        bullets: [
          'Dentists: records for the patients they have treated',
          'Receptionists: the patient list needed to coordinate bookings',
          'Patients: their own records and appointments',
        ],
      },
    ],
    faqs: [
      {
        question: "Who can see a patient's records?",
        answer:
          "The dentists who treat the patient, and the patient themselves. Staff accounts only access your clinic's workspace after your clinic admin approves them.",
      },
      {
        question: 'How is the data protected?',
        answer:
          'Records remain on DentistDSS servers and are shown only to signed-in accounts with the appropriate role. Our privacy policy explains how data is stored and protected.',
      },
    ],
  },
  {
    slug: 'staff-roles',
    name: 'Staff roles and approvals',
    summary: 'Dedicated views for dentists, receptionists, and admins, with approval required before anyone joins.',
    seoTitle: 'Staff Roles & Approvals for Dental Clinics',
    description:
      'Give dentists, receptionists, and clinic admins dedicated views. Staff request access to your clinic, you approve each account, and roles stay separated.',
    heading: 'Clear roles and approvals for your team',
    intro:
      'Everyone at your clinic signs in with their own DentistDSS account. Each role gets a workspace built for its responsibilities, and no one joins your clinic until an admin approves them.',
    sections: [
      {
        heading: 'A dedicated workspace for each role',
        paragraphs: ['Navigation and screens adapt to the role of the person signed in:'],
        bullets: [
          'Dentists: appointments, schedule and availability, patient records, note summaries, the clinical assistant, and messages',
          'Receptionists: appointments, the patient list, communications, and messages',
          'Clinic admins: staff management, approvals, opening hours, holidays, and clinic settings',
          'Patients: their appointments, dental records, Dentabot, and messages',
        ],
      },
      {
        heading: 'Approve every person who joins your clinic',
        paragraphs: [
          "Dentists and receptionists sign up, choose your clinic, and verify their email. Their account then waits for your approval so only the people you accept see your clinic's schedule and patients. New clinics are reviewed by the DentistDSS team.",
        ],
      },
      {
        heading: 'Clinic conversations in one inbox',
        paragraphs: [
          'Every role has a messages inbox inside DentistDSS, keeping practice communication alongside appointments and records instead of scattered across personal email.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How do staff join our clinic?',
        answer:
          'They sign up as clinic staff, select your clinic, and verify their email. You review and approve their account from the Approvals page.',
      },
      {
        question: 'Can one clinic have several dentists?',
        answer:
          'Yes. Each dentist maintains their own availability, and patients pick a dentist when booking online.',
      },
    ],
  },
];

const bySlug = new Map(CLINIC_FEATURES.map((feature) => [feature.slug, feature]));

export const findClinicFeature = (slug: string | undefined): ClinicFeature | undefined =>
  slug ? bySlug.get(slug as ClinicFeature['slug']) : undefined;
