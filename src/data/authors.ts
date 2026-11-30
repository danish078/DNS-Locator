export interface AuthorProfile {
  id: 'site-owner';
  name: string;
  role: string;
  bio: string;
  expertise: string[];
  sameAs: string[];
}

export const SITE_ORIGIN = 'https://dnslocator.online';

export const ORGANIZATION_INFO = {
  name: 'DNS Locator',
  legalName: 'DNS Locator Network Diagnostics',
  url: SITE_ORIGIN,
  logo: `${SITE_ORIGIN}/icon-512.png`,
  email: 'support@dnslocator.online',
  description:
    'Independent global DNS propagation, zone inspection, and resolver latency diagnostics utility verifying live public DNS records across 18 worldwide checkpoints.',
  // Add only profiles the site actually controls (e.g. a GitHub or LinkedIn page).
  sameAs: [] as string[],
};

// The real person who writes and reviews the site's content.
// TODO(owner): add your LinkedIn or GitHub profile URL to sameAs. Invented author personas are a
// misrepresentation risk for AdSense review and Google's quality guidelines.
export const AUTHORS: Record<AuthorProfile['id'], AuthorProfile> = {
  'site-owner': {
    id: 'site-owner',
    name: 'John Stuart',
    role: 'Founder & Developer, DNS Locator',
    bio: 'John Stuart is the founder and developer of DNS Locator. John built the site\'s global DNS propagation checker and record lookup tools, and writes and reviews every guide on DNS records, propagation timing, and email authentication published here.',
    expertise: ['DNS Propagation', 'DNS Record Types', 'Email Authentication (SPF, DMARC)', 'Domain Migrations'],
    sameAs: [],
  },
};

export function getAuthorById(id: AuthorProfile['id']): AuthorProfile {
  return AUTHORS[id];
}
