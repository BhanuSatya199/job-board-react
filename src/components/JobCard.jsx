import { useJobStore } from "../store/useJobStore";

export default function JobCard({ job }) {
  const { bookmarks, toggleBookmark } = useJobStore();
  const bookmarked = bookmarks.includes(job.id);

  return (
    <div
      data-testid={`job-card-${job.id}`}
      className="border p-4 rounded shadow"
    >
      <h3>{job.title}</h3>
      <p>{job.location}</p>
      <p data-testid="job-salary">${job.salary}</p>
      <p>{job.skills.join(", ")}</p>

      <button
        data-testid={`bookmark-btn-${job.id}`}
        data-bookmarked={bookmarked ? "true" : "false"}
        onClick={() => toggleBookmark(job.id)}
      >
        {bookmarked ? "★" : "☆"}
      </button>
    </div>
  );
}
