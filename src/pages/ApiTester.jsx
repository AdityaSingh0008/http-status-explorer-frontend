import StatusExplanation from "../components/StatusExplanation";
import { useState } from "react";
import { testAPI } from "../services/api";

function ApiTester() {
  const [url, setUrl] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleRequest = async () => {
    if (!url) {
      alert("Please enter a URL");
      return;
    }

    setLoading(true);

    const res = await testAPI(url);

    setResponse(res);
    const history = JSON.parse(localStorage.getItem("history")) || [];

history.unshift({
  url,
  status: res.status,
  time: new Date().toLocaleString(),
});

localStorage.setItem("history", JSON.stringify(history));
    setLoading(false);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>API Tester</h1>

      <input
        type="text"
        placeholder="Enter API URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{
          width: "500px",
          padding: "10px",
          fontSize: "16px",
        }}
      />

      <button
        onClick={handleRequest}
        style={{
          marginLeft: "10px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Send Request
      </button>

      {loading && <p>Loading...</p>}

      {response && (
        <div
          style={{
            marginTop: "30px",
            border: "1px solid #ddd",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h2>Status: {response.status}</h2>

<StatusExplanation status={response.status} />

<h3>Headers</h3>

          <pre>
            {JSON.stringify(response.headers, null, 2)}
          </pre>

          <h3>Response Data</h3>

          <pre>
            {JSON.stringify(response.data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

export default ApiTester;