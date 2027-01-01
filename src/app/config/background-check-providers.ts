/**
 * Every background check in KRenter and who carries it out. Shown on
 * /background-checks and in the privacy policy, which promise that this list
 * is updated BEFORE a company gets anyone's details.
 *
 * Keep it the same as the app's server (repo krenterkapp,
 * functions/src/background_check/catalog.ts and partners/): when a company is
 * connected there, first put its name here and set `available` to true.
 */
export interface BackgroundCheck {
  country: 'India' | 'United States' | 'United Arab Emirates';
  check: string;
  /** Who carries it out. Without a contract: what kind of company it will be. */
  provider: string;
  providerNote?: string;
  website?: string;
  /** What KRenter sends them about the renter. */
  receives: string;
  /** Carried out by a company (true) or by KRenter's own software (false). */
  byCompany: boolean;
  available: boolean;
}

export const backgroundChecks: readonly BackgroundCheck[] = [
  {
    country: 'India',
    check: 'Court records',
    provider: 'eCourtsIndia',
    providerNote: 'A private company that searches public court records.',
    website: 'https://ecourtsindia.com/',
    receives: "Full name, and the father's or a relative's name.",
    byCompany: true,
    available: false,
  },
  {
    country: 'India',
    check: 'CIBIL credit score',
    provider: 'A company allowed to provide TransUnion CIBIL scores',
    providerNote: 'Not chosen yet. We will name it here first.',
    receives: "Full name, phone, email, the rental property and the owner's name.",
    byCompany: true,
    available: false,
  },
  {
    country: 'India',
    check: 'Police verification',
    provider: 'A verification company',
    providerNote: 'Not chosen yet. We will name it here first.',
    receives: "Full name, the father's or a relative's name, phone, email, the rental property and the owner's name.",
    byCompany: true,
    available: false,
  },
  {
    country: 'India',
    check: 'Aadhaar card',
    provider: "KRenter's own software",
    providerNote: 'No other company. See "The Aadhaar card check" below.',
    receives: 'Nothing. The card is not sent to another company.',
    byCompany: false,
    available: false,
  },
  {
    country: 'United States',
    check: 'Criminal, eviction, credit and income',
    provider: 'Checkr',
    providerNote: 'It asks the renter for the rest on its own page, such as the Social Security number. KRenter never sees it.',
    website: 'https://tenant.checkr.com/',
    receives: "Name, email, US phone number, the address of the rental property and the owner's name.",
    byCompany: true,
    available: false,
  },
  {
    country: 'United Arab Emirates',
    check: 'Credit score',
    provider: 'Al Etihad Credit Bureau',
    providerNote: "The owner orders the report in the bureau's own app and the renter agrees in UAE PASS. KRenter only explains the steps and does not get the report.",
    website: 'https://etihadbureau.ae/',
    receives: 'Nothing. The owner orders the report there directly.',
    byCompany: true,
    available: true,
  },
];
