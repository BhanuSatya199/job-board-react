import { useEffect, useState } from "react";
import data from "../data/mock-data.json";
import { useJobStore } from "../store/useJobStore";
import JobList from "../components/JobList";
import FiltersPanel from "../components/FiltersPanel";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";

export default function Home() {
  const { filters } = useJobStore();
  const [view, setView] = useState("grid");
  const [page, setPage] = useState(1);

  let jobs = data.jobs;

  // filtering
  if (filters.jobType)
    jobs = jobs.filter((j) => j.jobType === filters.jobType);

  if (filters.skills.length > 0)
    jobs = jobs.filter((j) =>
      filters.skills.every((s) => j.skills.includes(s))
    );

  jobs = jobs.filter(
    (j) =>
      j.salary >= filters.salaryRange[0] &&
      j.salary <= filters.salaryRange[1]
  );

  if (filters.search)
    jobs = jobs.filter(
      (j) =>
        j.title.toLowerCase().includes(filters.search.toLowerCase())
    );

  const pageSize = 10;
  const paginated = jobs.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="p-4">
      <button data-testid="grid-view-btn" onClick={() => setView("grid")}>
        Grid
      </button>
      <button data-testid="list-view-btn" onClick={() => setView("list")}>
        List
      </button>

      <SearchBar />
      <FiltersPanel />
      <JobList jobs={paginated} view={view} />
      <Pagination page={page} setPage={setPage} />
    </div>
  );
}
