function CategoryFilter({ category, setCategory }) {
  return (
    <select
      value={category}
      onChange={(e) => setCategory(e.target.value)}
      style={{
        marginLeft: "20px",
        padding: "10px",
      }}
    >
      <option value="">All Categories</option>
      <option value="1xx">1xx</option>
      <option value="2xx">2xx</option>
      <option value="3xx">3xx</option>
      <option value="4xx">4xx</option>
      <option value="5xx">5xx</option>
    </select>
  );
}

export default CategoryFilter;