import data from "../data/mock-data.json";
import { useJobStore } from "../store/useJobStore";
import JobCard from "../components/JobCard";

export default function Tracker() {
  const { bookmarks } = useJobStore();

  const jobs = data.jobs.filter((job) =>
    bookmarks.includes(job.id)
  );

  if (jobs.length === 0) {
    return <h2>No bookmarked jobs</h2>;
  }

  return (
    <div data-testid="tracker-page">
      <h2>Bookmarked Jobs</h2>

      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
}
