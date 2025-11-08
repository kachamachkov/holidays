type CountriesResponse = [
  {
    isoCode: string;
    name: [
      {
        language: string;
        text: string;
      }
    ];
    officialLanguages: string[];
  }
];

type PublicHolidayResponse = [
  {
    id: string;
    startDate: string;
    endDate: string;
    type: string;
    name: {
      language: string;
      text: string;
    }[];
    regionalScope: string;
    temporalScope: string;
    nationwide: boolean;
  }
];

export const getCountries = async (): Promise<CountriesResponse> => {
  const res = await fetch(
    `https://openholidaysapi.org/Countries?languageIsoCode=EN`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch");
  }

  return res.json();
};

export const getPublicHolidays = async (
  countryIsoCode: string
): Promise<PublicHolidayResponse> => {
  const params = new URLSearchParams({
    countryIsoCode,
    validFrom: "2025-01-01",
    validTo: "2025-12-31",
  });

  const res = await fetch(
    `https://openholidaysapi.org/PublicHolidays?${params}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch.");
  }

  return res.json();
};
