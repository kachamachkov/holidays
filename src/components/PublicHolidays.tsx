import { useQuery } from "@tanstack/react-query";
import { getCountries, getPublicHolidays } from "../services/api.ts";
import { useState } from "react";

export default function PublicHolidays() {
  const [selectedCountry, setSelectedCountry] = useState<string>("BG");

  const { data: countries, isLoading: areCountriesLoading } = useQuery({
    queryKey: ["countries"],
    queryFn: getCountries,
  });

  const { data: publicHolidays } = useQuery({
    queryKey: ["holidays", selectedCountry],
    queryFn: () => getPublicHolidays(selectedCountry),
  });

  return (
    <div className="container paper margin-top-large">
      <h1>Public Holidays</h1>

      <select
        value={selectedCountry}
        onChange={(e) => setSelectedCountry(e.target.value)}
      >
        {areCountriesLoading && <option>Loading...</option>}
        {countries?.map((country) => (
          <option key={country.isoCode} value={country.isoCode}>
            {country.name[0].text}
          </option>
        ))}
      </select>

      <ul>
        {publicHolidays?.map((holiday) => (
          <li key={holiday.id}>
            {holiday.startDate} - {holiday.name[0].text}
          </li>
        ))}
      </ul>
    </div>
  );
}
