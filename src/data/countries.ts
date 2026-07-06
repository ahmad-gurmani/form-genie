/**
 * Countries Data
 * List of countries for address generation
 */

export const COUNTRIES = [
  { name: 'United States', code: 'US', dialCode: '+1' },
  { name: 'Canada', code: 'CA', dialCode: '+1' },
  { name: 'United Kingdom', code: 'GB', dialCode: '+44' },
  { name: 'Germany', code: 'DE', dialCode: '+49' },
  { name: 'France', code: 'FR', dialCode: '+33' },
  { name: 'Italy', code: 'IT', dialCode: '+39' },
  { name: 'Spain', code: 'ES', dialCode: '+34' },
  { name: 'Netherlands', code: 'NL', dialCode: '+31' },
  { name: 'Belgium', code: 'BE', dialCode: '+32' },
  { name: 'Switzerland', code: 'CH', dialCode: '+41' },
  { name: 'Sweden', code: 'SE', dialCode: '+46' },
  { name: 'Norway', code: 'NO', dialCode: '+47' },
  { name: 'Denmark', code: 'DK', dialCode: '+45' },
  { name: 'Finland', code: 'FI', dialCode: '+358' },
  { name: 'Poland', code: 'PL', dialCode: '+48' },
  { name: 'Australia', code: 'AU', dialCode: '+61' },
  { name: 'New Zealand', code: 'NZ', dialCode: '+64' },
  { name: 'Japan', code: 'JP', dialCode: '+81' },
  { name: 'China', code: 'CN', dialCode: '+86' },
  { name: 'India', code: 'IN', dialCode: '+91' },
  { name: 'Brazil', code: 'BR', dialCode: '+55' },
  { name: 'Mexico', code: 'MX', dialCode: '+52' },
  { name: 'South Korea', code: 'KR', dialCode: '+82' },
  { name: 'Singapore', code: 'SG', dialCode: '+65' },
  { name: 'Hong Kong', code: 'HK', dialCode: '+852' },
  { name: 'Thailand', code: 'TH', dialCode: '+66' },
  { name: 'Vietnam', code: 'VN', dialCode: '+84' },
  { name: 'Philippines', code: 'PH', dialCode: '+63' },
  { name: 'Indonesia', code: 'ID', dialCode: '+62' },
  { name: 'Malaysia', code: 'MY', dialCode: '+60' },
]

export const COUNTRY_CODES = COUNTRIES.map((c) => c.code)
export const COUNTRY_NAMES = COUNTRIES.map((c) => c.name)

export function getCountryByCode(code: string) {
  return COUNTRIES.find((c) => c.code === code)
}

export function getCountryByName(name: string) {
  return COUNTRIES.find((c) => c.name === name)
}

export function getDialCode(countryCode: string): string {
  const country = getCountryByCode(countryCode)
  return country?.dialCode || '+1'
}
