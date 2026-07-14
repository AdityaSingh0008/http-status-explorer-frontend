function SearchBar({ search, setSearch }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        marginBottom: "35px",
      }}
    >
      <input
        type="text"
        placeholder="🔍 Search HTTP Status..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          flex: 1,
          padding: "16px",
          background: "#1E293B",
          border: "none",
          borderRadius: "14px",
          color: "white",
          fontSize: "17px",
        }}
      />
    </div>
  );
}

export default SearchBar;