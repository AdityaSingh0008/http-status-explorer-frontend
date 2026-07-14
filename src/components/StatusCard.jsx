import { motion } from "framer-motion";
import { Heart } from "lucide-react";

function StatusCard({ status }) {
  const addToFavorites = () => {
    const favorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.find(
      (item) => item.code === status.code
    );

    if (!exists) {
      favorites.push(status);

      localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
      );

      alert("Added to Favorites ❤️");
    } else {
      alert("Already in Favorites!");
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ duration: 0.25 }}
      style={{
        background: "rgba(30,41,59,.55)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,.08)",
        padding: "28px",
        borderRadius: "18px",
        marginBottom: "25px",
        boxShadow: "0 20px 40px rgba(0,0,0,.25)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h1>{status.code}</h1>

          <h2>{status.title}</h2>

          <p style={{ color: "#94A3B8" }}>
            {status.description}
          </p>

          <span
            style={{
              display: "inline-block",
              marginTop: "10px",
              background: "#2563EB",
              padding: "6px 12px",
              borderRadius: "20px",
              fontSize: "14px",
            }}
          >
            {status.category}
          </span>

          <br />
          <br />

          <button onClick={addToFavorites}>
            ❤️ Add to Favorites
          </button>
        </div>

        <Heart size={28} color="#3B82F6" />
      </div>
    </motion.div>
  );
}

export default StatusCard;