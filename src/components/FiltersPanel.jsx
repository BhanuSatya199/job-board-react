import Select from "react-select";
import Slider from "react-slider";
import { useJobStore } from "../store/useJobStore";

export default function FiltersPanel() {
  const { filters, setFilters } = useJobStore();

  const skillsOptions = [
    { value: "React", label: "React" },
    { value: "TypeScript", label: "TypeScript" },
    { value: "Node.js", label: "Node.js" }
  ];

  return (
    <div className="p-4 border">
      <h2>Filters</h2>

      <button
        data-testid="filter-job-type-remote"
        onClick={() => setFilters({ ...filters, jobType: "Remote" })}
      >
        Remote
      </button>

      <div data-testid="filter-skills">
        <Select
          isMulti
          options={skillsOptions}
          onChange={(selected) =>
            setFilters({
              ...filters,
              skills: selected.map((s) => s.value)
            })
          }
        />
      </div>

      <div data-testid="filter-salary-slider">
        <Slider
          value={filters.salaryRange}
          min={0}
          max={200000}
          onChange={(val) =>
            setFilters({ ...filters, salaryRange: val })
          }
        />
      </div>

      <button
        data-testid="clear-filters-btn"
        onClick={() =>
          setFilters({ jobType: "", skills: [], salaryRange: [0, 200000], search: "" })
        }
      >
        Clear Filters
      </button>
    </div>
  );
}
