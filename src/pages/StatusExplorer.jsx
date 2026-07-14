import { useState } from "react";
import { statusCodes } from "../data/statusCodes";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import StatusCard from "../components/StatusCard";

function StatusExplorer() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filteredStatus = statusCodes.filter((status) => {
    const matchCode = status.code.toString().includes(search);
    const matchCategory =
      category === "" || status.category === category;

    return matchCode && matchCategory;
  });

  return (
    <div style={{ padding: "20px" }}>
      <h1>Status Explorer</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CategoryFilter
        category={category}
        setCategory={setCategory}
      />

      {filteredStatus.length > 0 ? (
        filteredStatus.map((status) => (
          <StatusCard
            key={status.code}
            status={status}
          />
        ))
      ) : (
        <p>No status code found.</p>
      )}
    </div>
  );
}

export default StatusExplorer;