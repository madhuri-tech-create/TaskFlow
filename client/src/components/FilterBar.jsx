export default function FilterBar({ filters, search, onSearch, onChange, onReset, hasFilters }) {
  return (
    <div className="toolbar" role="search">
      <label className="field grow">
        <span>Search</span>
        <input type="search" placeholder="Search title or description" value={search} onChange={(e) => onSearch(e.target.value)} />
      </label>
      <label className="field">
        <span>Status</span>
        <select value={filters.status} onChange={(e) => onChange({ status: e.target.value })}>
          <option value="">All statuses</option>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="completed">Completed</option>
        </select>
      </label>
      <label className="field">
        <span>Priority</span>
        <select value={filters.priority} onChange={(e) => onChange({ priority: e.target.value })}>
          <option value="">All priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </label>
      <label className="field">
        <span>Sort by</span>
        <select
          value={`${filters.sort}:${filters.order}`}
          onChange={(e) => {
            const [sort, order] = e.target.value.split(':');
            onChange({ sort, order });
          }}
        >
          <option value="createdAt:desc">Newest first</option>
          <option value="createdAt:asc">Oldest first</option>
          <option value="dueDate:asc">Due date (soonest)</option>
          <option value="dueDate:desc">Due date (latest)</option>
          <option value="priority:desc">Priority (high to low)</option>
          <option value="priority:asc">Priority (low to high)</option>
          <option value="title:asc">Title (A to Z)</option>
          <option value="title:desc">Title (Z to A)</option>
        </select>
      </label>
      {hasFilters && (
        <button type="button" className="btn btn-ghost" onClick={onReset}>
          Clear filters
        </button>
      )}
    </div>
  );
}
