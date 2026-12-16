// Controlled filter form: the parent (Courses page) owns the state,
// this component just displays the inputs and reports changes.
export default function CourseFilters({ filters, categories, onChange, onReset }) {
  function update(field) {
    return (event) => onChange({ ...filters, [field]: event.target.value });
  }

  return (
    <form className="filters" role="search" onSubmit={(event) => event.preventDefault()}>
      <div className="field">
        <label htmlFor="search">Search</label>
        <input
          id="search"
          type="search"
          placeholder="e.g. React, cloud, SQL"
          value={filters.search}
          onChange={update('search')}
        />
      </div>

      <div className="field">
        <label htmlFor="category">Category</label>
        <select id="category" value={filters.category} onChange={update('category')}>
          <option value="All">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="level">Level</label>
        <select id="level" value={filters.level} onChange={update('level')}>
          <option value="All">All levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
        </select>
      </div>

      <div className="field">
        <label htmlFor="sort">Sort by</label>
        <select id="sort" value={filters.sort} onChange={update('sort')}>
          <option value="title">Title (A–Z)</option>
          <option value="rating">Highest rated</option>
          <option value="duration">Shortest first</option>
        </select>
      </div>

      <button type="button" className="btn btn--secondary" onClick={onReset}>
        Reset
      </button>
    </form>
  );
}
