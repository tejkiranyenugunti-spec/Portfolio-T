/** Local logos (you provided): Deloitte, Carelon, Secure Machines */
const localLogos: [string, string][] = [
  ['deloitte', '/logos/deloitte.png'],
  ['carelon', '/logos/carelon.png'],
  ['secure machines', '/logos/secure-machines.png'],
];

/** Clearbit fallback for other companies */
const companyToDomain: [string, string][] = [
  ['deloitte', 'deloitte.com'],
  ['carelon', 'carelon.com'],
  ['secure machines', 'securemachines.in'],
];

export function getCompanyLogoUrl(companyName: string): string | null {
  const lower = companyName.toLowerCase();
  for (const [name, path] of localLogos) {
    if (lower.includes(name)) return path;
  }
  for (const [name, domain] of companyToDomain) {
    if (lower.includes(name)) return `https://logo.clearbit.com/${domain}`;
  }
  return null;
}

/** Local institution logos (you provided): SJSU, New Horizon College of Engineering */
const localInstitutionLogos: [string, string][] = [
  ['san jose state', '/logos/sjsu.png'],
  ['sjsu', '/logos/sjsu.png'],
  ['new horizon', '/logos/new-horizon.png'],
];

/** Clearbit fallback for other schools */
const institutionToDomain: [string, string][] = [
  ['san jose state', 'sjsu.edu'],
  ['sjsu', 'sjsu.edu'],
  ['new horizon college', 'newhorizoncollegeofengineering.in'],
];

export function getInstitutionLogoUrl(institutionName: string): string | null {
  const lower = institutionName.toLowerCase();
  for (const [name, path] of localInstitutionLogos) {
    if (lower.includes(name)) return path;
  }
  for (const [name, domain] of institutionToDomain) {
    if (lower.includes(name)) return `https://logo.clearbit.com/${domain}`;
  }
  return null;
}
