export default function Pagination({ page, setPage }) {
  return (
    <div data-testid="pagination-controls">
      <button data-testid="pagination-next" onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  );
}
