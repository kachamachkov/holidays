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

export const getCountries = async (): Promise<CountriesResponse> => {
  const res = await fetch(
    `https://openholidaysapi.org/Countries?languageIsoCode=EN`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch");
  }

  return res.json();
};
