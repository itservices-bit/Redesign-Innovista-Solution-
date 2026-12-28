import {
  parsePhoneNumber,
  isValidPhoneNumber,
  getCountries,
  type CountryCode,
} from "libphonenumber-js";
import { DETERMINISTIC_COUNTRIES } from "./country-data";

export const DEFAULT_COUNTRY: CountryCode = "IN";

export function normalizePhone(input: string, country: CountryCode = DEFAULT_COUNTRY): string {
  if (!input) return "";
  try {
    const parsed = parsePhoneNumber(input, country);
    if (parsed) return parsed.format("E.164");
  } catch {}
  return input;
}

export function isValidPhone(e164: string): boolean {
  if (!e164) return false;
  try {
    return isValidPhoneNumber(e164);
  } catch {
    return false;
  }
}

export function formatPhone(input: string, country: CountryCode = DEFAULT_COUNTRY): string {
  if (!input) return "";
  try {
    const parsed = parsePhoneNumber(input, country);
    if (parsed) return parsed.formatInternational();
  } catch {}
  return input;
}

export function getCountryList(): { code: CountryCode; name: string; dialCode: string }[] {
  return Object.values(DETERMINISTIC_COUNTRIES)
    .filter((entry) => getCountries().includes(entry.code as CountryCode))
    .map((entry) => ({
      code: entry.code as CountryCode,
      name: entry.name,
      dialCode: entry.dialCode,
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}
