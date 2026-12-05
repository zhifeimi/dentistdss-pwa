import { ARTICLES, articlePath } from '../content/articles/index.ts';
import {
  CLINIC_FEATURES,
  featurePath,
  FOR_CLINICS_HUB,
  FOR_CLINICS_PATH,
} from '../content/forClinics.ts';
import {
  articleJsonLd,
  breadcrumbJsonLd,
  type JsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from './jsonld.ts';
import { findOgCard, ogCardPath } from './ogCards.ts';
import { normalizePath } from './site.ts';

/**
 * SEO metadata for one public URL. This registry is the single source of truth
 * for titles, descriptions, canonical URLs, robots rules, structured data and
 * the sitemap. Every public route in src/routes/index.tsx needs an entry here
 * (tests/unit/seo.test.ts enforces it). Article and For clinics entries are
 * generated from src/content.
 *
 * Copy rules: en-AU wording, titles ~30–60 characters with the brand last,
 * descriptions ~70–160 characters, every title and description unique.
 */
export interface PageSeo {
  path: string;
  title: string;
  description: string;
  /** false → `noindex, follow`, no canonical, left out of the sitemap. */
  index: boolean;
  ogType?: 'website' | 'article';
  /** Site path or absolute URL of a 1200×630 image. Defaults to the site card. */
  ogImage?: string;
  ogImageAlt?: string;
  jsonLd?: JsonLd[];
  /** ISO date of the last real content change; feeds sitemap <lastmod>. */
  lastModified?: string;
}

const home = { name: 'Home', path: '/' };
const learn = { name: 'Learn', path: '/learn' };
const forClinics = { name: 'For clinics', path: FOR_CLINICS_PATH };
const brand = (title: string) => `${title} | DentistDSS`;

export const STATIC_PAGES: readonly PageSeo[] = [
  {
    path: '/',
    title: 'Find a Dentist & Book Online in Australia | DentistDSS',
    description:
      'Compare Australian dental clinics by suburb, name, or treatment, see open times, and book online without the phone queue. Ask Dentabot any time.',
    index: true,
    jsonLd: [organizationJsonLd(), websiteJsonLd()],
  },
  {
    path: '/find-a-clinic',
    title: 'Dentists Near You – Compare & Book Online | DentistDSS',
    description:
      'Find a dentist near you. Compare clinics by suburb, name, or treatment on an interactive map and book your dental visit online.',
    index: true,
    jsonLd: [breadcrumbJsonLd([home, { name: 'Find a clinic', path: '/find-a-clinic' }])],
  },
  {
    path: '/learn',
    title: 'Dental Health Guides & Oral Care Advice | DentistDSS',
    description:
      'Plain-language dental guides covering gum disease, cavities, wisdom teeth, sensitive teeth, bad breath, implants, and when to see a dentist.',
    index: true,
    jsonLd: [breadcrumbJsonLd([home, { name: 'Learn', path: '/learn' }])],
  },
  {
    path: '/quiz',
    title: 'Oral Health Quiz: Check Your Daily Habits | DentistDSS',
    description:
      'Answer 20 practical questions on brushing, flossing, diet, and check-ups to see how your daily oral care habits measure up, with clear next steps.',
    index: true,
    jsonLd: [breadcrumbJsonLd([home, { name: 'Oral health quiz', path: '/quiz' }])],
  },
  {
    path: '/book',
    title: 'Dental Reading List: Curated Reference Books | DentistDSS',
    description:
      'Curated dental books for students, clinicians, and curious patients, spanning clinical dentistry handbooks and head and neck anatomy references.',
    index: true,
    jsonLd: [breadcrumbJsonLd([home, { name: 'Reading list', path: '/book' }])],
  },
  {
    path: '/privacy',
    title: 'Privacy Policy: How We Protect Your Data | DentistDSS',
    description:
      'How DentistDSS collects, uses, stores, and protects personal and health information for patients, dentists, receptionists, and clinic admins.',
    index: true,
  },
  {
    path: '/terms',
    title: 'Terms & Conditions of Use | DentistDSS',
    description:
      'The terms that apply when using DentistDSS to compare dental clinics, book appointments online, chat with Dentabot, or manage a dental practice.',
    index: true,
  },
  // Account and onboarding screens: useful to people, not to searchers.
  {
    path: '/login',
    title: 'Log In to Your Account | DentistDSS',
    description: 'Log in to DentistDSS to manage dental appointments, visit records, and your clinic schedule.',
    index: false,
  },
  {
    path: '/signup',
    title: 'Create Your Patient Account | DentistDSS',
    description: 'Create a DentistDSS patient account to book dental appointments, ask Dentabot, and keep your records in one place.',
    index: false,
  },
  {
    path: '/signup/clinic-staff',
    title: "Join Your Clinic's Team | DentistDSS",
    description: 'Dentists and receptionists can create a staff account and request approval from their clinic admin.',
    index: false,
  },
  {
    path: '/signup/clinic-admin',
    title: 'Register Your Dental Clinic | DentistDSS',
    description: 'Register your dental clinic on DentistDSS to take online bookings and organise your front desk.',
    index: false,
  },
  {
    path: '/verify-email-code',
    title: 'Enter Your Verification Code | DentistDSS',
    description: 'Enter the verification code emailed to you to confirm your DentistDSS account and finish signing up.',
    index: false,
  },
  {
    path: '/signup/verify',
    title: 'Confirm Your Email Address | DentistDSS',
    description: 'Confirming your email address so you can start using your DentistDSS account.',
    index: false,
  },
  {
    path: '/pending-approval',
    title: 'Account Waiting for Approval | DentistDSS',
    description: 'Your DentistDSS staff or clinic account is waiting for approval before you can sign in.',
    index: false,
  },
];

export const NOT_FOUND_PAGE: PageSeo = {
  path: '/404',
  title: 'Page Not Found | DentistDSS',
  description: 'This page does not exist. Find a dental clinic, read our oral health guides or go back home.',
  index: false,
};

/** /for-clinics and its feature pages. */
export const FOR_CLINICS_PAGES: readonly PageSeo[] = [
  {
    path: FOR_CLINICS_PATH,
    title: brand(FOR_CLINICS_HUB.seoTitle),
    description: FOR_CLINICS_HUB.description,
    index: true,
    jsonLd: [
      softwareApplicationJsonLd(FOR_CLINICS_PATH, FOR_CLINICS_HUB.description),
      breadcrumbJsonLd([home, forClinics]),
    ],
  },
  ...CLINIC_FEATURES.map((feature): PageSeo => ({
    path: featurePath(feature),
    title: brand(feature.seoTitle),
    description: feature.description,
    index: true,
    jsonLd: [breadcrumbJsonLd([home, forClinics, { name: feature.name, path: featurePath(feature) }])],
  })),
];

/** One page per published Learn article (drafts are not in ARTICLES). */
export const ARTICLE_PAGES: readonly PageSeo[] = ARTICLES.map((article): PageSeo => {
  const path = articlePath(article);
  return {
    path,
    title: brand(article.seoTitle),
    description: article.description,
    index: true,
    ogType: 'article',
    ogImage: article.image.src,
    ogImageAlt: article.image.alt,
    lastModified: article.dateModified,
    jsonLd: [
      ...articleJsonLd({
        path,
        headline: article.title,
        description: article.description,
        image: article.image.src,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        reviewer: article.reviewer,
      }),
      breadcrumbJsonLd([home, learn, { name: article.title, path }]),
    ],
  };
});

/** Gives a page its own share card (src/seo/ogCards.ts) when it has one. */
const withShareCard = (page: PageSeo): PageSeo => {
  const card = page.ogImage ? undefined : findOgCard(page.path);
  return card ? { ...page, ogImage: ogCardPath(card), ogImageAlt: card.heading } : page;
};

/** Every public page: what the prerender writes and the sitemap lists (if indexable). */
export const PUBLIC_PAGES: readonly PageSeo[] = [
  ...[...STATIC_PAGES, ...FOR_CLINICS_PAGES].map(withShareCard),
  ...ARTICLE_PAGES,
];

const pagesByPath = new Map(PUBLIC_PAGES.map((page) => [page.path, page]));

/** Registry entry for a public path, ignoring query, hash and trailing slash. */
export function findPage(pathname: string): PageSeo | undefined {
  return pagesByPath.get(normalizePath(pathname));
}

/** Pages that belong in the sitemap. */
export function indexablePages(pages: readonly PageSeo[] = PUBLIC_PAGES): PageSeo[] {
  return pages.filter((page) => page.index);
}
