import JobCard from "./JobCard";

export default function JobList({ jobs, view }) {
  return (
    <div
      data-testid="job-list-container"
      data-view-mode={view}
      className={view === "grid" ? "grid grid-cols-2 gap-4" : "flex flex-col gap-4"}
    >
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
