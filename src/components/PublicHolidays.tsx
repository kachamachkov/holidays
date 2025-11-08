import { useQuery } from "@tanstack/react-query";
import { getCountries } from "../services/api.ts";

export default function PublicHolidays() {
  const { data: countries, isLoading: areCountriesLoading } = useQuery({
    queryKey: ["countries"],
    queryFn: getCountries,
  });

  return (
    <div>
      <h1>Public Holidays</h1>
      <p>List of public holidays will be displayed here.</p>
    </div>
  );
}
