import { useEffect, useState } from "react";

function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(saved);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>API Request History</h1>

      {history.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        history.map((item, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              marginTop: "10px",
              borderRadius: "8px",
            }}
          >
            <p><strong>URL:</strong> {item.url}</p>
            <p><strong>Status:</strong> {item.status}</p>
            <p><strong>Time:</strong> {item.time}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default History;