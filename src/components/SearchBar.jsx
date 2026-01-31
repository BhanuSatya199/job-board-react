import debounce from "lodash.debounce";
import { useJobStore } from "../store/useJobStore";

export default function SearchBar() {
  const { filters, setFilters } = useJobStore();

  const handleChange = debounce((e) => {
    setFilters({ ...filters, search: e.target.value });
  }, 300);

  return (
    <input
      data-testid="search-input"
      placeholder="Search..."
      className="border p-2"
      onChange={handleChange}
    />
  );
}
