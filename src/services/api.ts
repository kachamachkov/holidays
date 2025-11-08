export const getCountries = async () => {
  const res = await fetch(
    `https://openholidaysapi.org/Countries?languageIsoCode=EN`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch");
  }

  return res.json();
};
