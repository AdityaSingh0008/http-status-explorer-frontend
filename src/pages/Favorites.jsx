import { useEffect, useState } from "react";
import StatusCard from "../components/StatusCard";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(saved);
  }, []);

  return (
    <div className="container">
      <h1>Favorites</h1>

      {favorites.length === 0 ? (
        <p>No favorites yet.</p>
      ) : (
        favorites.map((status) => (
          <StatusCard
            key={status.code}
            status={status}
          />
        ))
      )}
    </div>
  );
}

export default Favorites;