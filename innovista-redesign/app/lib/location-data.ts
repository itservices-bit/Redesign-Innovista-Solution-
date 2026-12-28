export type LocationData = {
  code: string;
  name: string;
  cities: string[];
};

export type StateData = {
  code: string;
  name: string;
  cities: LocationData[];
};

export type CountryLocationData = {
  code: string;
  name: string;
  states: StateData[];
  postalPlaceholder: string;
  postalPattern?: RegExp;
};

export const COUNTRY_LOCATION_DATA: Record<string, CountryLocationData> = {
  IN: {
    code: "IN",
    name: "India",
    states: [
      {
        code: "HR",
        name: "Haryana",
        cities: [
          { code: "FBD", name: "Faridabad", cities: [] },
          { code: "GGM", name: "Gurugram", cities: [] },
          { code: "PNL", name: "Panipat", cities: [] },
          { code: "AMB", name: "Ambala", cities: [] },
        ],
      },
      {
        code: "MH",
        name: "Maharashtra",
        cities: [
          { code: "MUM", name: "Mumbai", cities: [] },
          { code: "PUN", name: "Pune", cities: [] },
          { code: "NAG", name: "Nagpur", cities: [] },
        ],
      },
      {
        code: "KA",
        name: "Karnataka",
        cities: [
          { code: "BLR", name: "Bengaluru", cities: [] },
          { code: "MYR", name: "Mysuru", cities: [] },
        ],
      },
      {
        code: "DL",
        name: "Delhi",
        cities: [
          { code: "NDL", name: "New Delhi", cities: [] },
        ],
      },
      {
        code: "TN",
        name: "Tamil Nadu",
        cities: [
          { code: "CHN", name: "Chennai", cities: [] },
          { code: "CBE", name: "Coimbatore", cities: [] },
        ],
      },
    ],
    postalPlaceholder: "400001",
    postalPattern: /^[1-9][0-9]{5}$/,
  },
  US: {
    code: "US",
    name: "United States",
    states: [
      {
        code: "CA",
        name: "California",
        cities: [
          { code: "LAX", name: "Los Angeles", cities: [] },
          { code: "SFO", name: "San Francisco", cities: [] },
          { code: "SDG", name: "San Diego", cities: [] },
          { code: "SAC", name: "Sacramento", cities: [] },
        ],
      },
      {
        code: "NY",
        name: "New York",
        cities: [
          { code: "NYC", name: "New York City", cities: [] },
          { code: "BUF", name: "Buffalo", cities: [] },
        ],
      },
      {
        code: "TX",
        name: "Texas",
        cities: [
          { code: "HOU", name: "Houston", cities: [] },
          { code: "DAL", name: "Dallas", cities: [] },
          { code: "AUS", name: "Austin", cities: [] },
        ],
      },
      {
        code: "WA",
        name: "Washington",
        cities: [
          { code: "SEA", name: "Seattle", cities: [] },
        ],
      },
    ],
    postalPlaceholder: "90210",
    postalPattern: /^[0-9]{5}(-[0-9]{4})?$/,
  },
  DE: {
    code: "DE",
    name: "Germany",
    states: [
      {
        code: "BY",
        name: "Bavaria (Bayern)",
        cities: [
          { code: "MUC", name: "Munich (München)", cities: [] },
          { code: "NUE", name: "Nuremberg (Nürnberg)", cities: [] },
          { code: "AUG", name: "Augsburg", cities: [] },
        ],
      },
      {
        code: "BE",
        name: "Berlin",
        cities: [
          { code: "BER", name: "Berlin", cities: [] },
        ],
      },
      {
        code: "BW",
        name: "Baden-Württemberg",
        cities: [
          { code: "STR", name: "Stuttgart", cities: [] },
          { code: "KAR", name: "Karlsruhe", cities: [] },
        ],
      },
      {
        code: "NI",
        name: "Lower Saxony (Niedersachsen)",
        cities: [
          { code: "HAN", name: "Hanover (Hannover)", cities: [] },
        ],
      },
    ],
    postalPlaceholder: "80331",
    postalPattern: /^[0-9]{5}$/,
  },
  GB: {
    code: "GB",
    name: "United Kingdom",
    states: [],
    postalPlaceholder: "SW1A 1AA",
    postalPattern: /^[A-Z]{1,2}[0-9][A-Z0-9]?[0-9][A-Z]{2}$/,
  },
  CA: {
    code: "CA",
    name: "Canada",
    states: [],
    postalPlaceholder: "K1A 0B1",
    postalPattern: /^[A-Z][0-9][A-Z]\s[0-9][A-Z][0-9]$/,
  },
  AU: {
    code: "AU",
    name: "Australia",
    states: [],
    postalPlaceholder: "2000",
    postalPattern: /^[0-9]{4}$/,
  },
  FR: {
    code: "FR",
    name: "France",
    states: [],
    postalPlaceholder: "75008",
    postalPattern: /^[0-9]{5}$/,
  },
  NL: {
    code: "NL",
    name: "Netherlands",
    states: [],
    postalPlaceholder: "1012 AB",
    postalPattern: /^[0-9]{4}\s[A-Z]{2}$/,
  },
  SG: {
    code: "SG",
    name: "Singapore",
    states: [],
    postalPlaceholder: "048585",
    postalPattern: /^[0-9]{6}$/,
  },
  AE: {
    code: "AE",
    name: "United Arab Emirates",
    states: [],
    postalPlaceholder: "",
    postalPattern: undefined,
  },
};

export function getCountryLocationData(countryCode: string): CountryLocationData | undefined {
  return COUNTRY_LOCATION_DATA[countryCode];
}

export function getPostalPlaceholder(countryCode: string): string {
  const data = COUNTRY_LOCATION_DATA[countryCode];
  return data?.postalPlaceholder ?? "Postal code";
}

export function getPostalPattern(countryCode: string): RegExp | undefined {
  return COUNTRY_LOCATION_DATA[countryCode]?.postalPattern;
}

export function getAllCountryCodes(): string[] {
  return Object.keys(COUNTRY_LOCATION_DATA);
}

export function hasStateData(countryCode: string): boolean {
  const data = COUNTRY_LOCATION_DATA[countryCode];
  return !!data && data.states.length > 0;
}
