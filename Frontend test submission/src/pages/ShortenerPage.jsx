import React, { useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:5001/api";

const ShortenerPage = () => {
  const [urls, setUrls] = useState([{ originalUrl: "", validity: 30, customCode: "" }]);
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const addUrl = () => {
    if (urls.length < 5) setUrls([...urls, { originalUrl: "", validity: 30, customCode: "" }]);
  };

  const handleShorten = async () => {
    try {
      const filtered = urls.filter(u => u.originalUrl.trim() !== "");
      const res = await axios.post(`${BASE_URL}/shorten`, { urls: filtered });
      setResults(res.data);
      setError("");
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || "Network error");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>URL Shortener</h1>
      {urls.map((u, idx) => (
        <div key={idx} style={{ marginBottom: "10px" }}>
          <input
            type="text"
            placeholder="Original URL"
            value={u.originalUrl}
            onChange={(e) => handleChange(idx, "originalUrl", e.target.value)}
          />
          <input
            type="number"
            placeholder="Validity (minutes)"
            value={u.validity}
            onChange={(e) => handleChange(idx, "validity", e.target.value)}
          />
          <input
            type="text"
            placeholder="Custom Code (optional)"
            value={u.customCode}
            onChange={(e) => handleChange(idx, "customCode", e.target.value)}
          />
        </div>
      ))}
      {urls.length < 5 && <button onClick={addUrl}>Add Another URL</button>}
      <button onClick={handleShorten}>Shorten</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {results.map((r, idx) => (
        <div key={idx}>
          <p>Original: {r.originalUrl}</p>
          <p>
            Short: <a href={r.shortUrl} target="_blank" rel="noreferrer">{r.shortUrl}</a>
          </p>
          <p>Expires: {new Date(r.expiry).toLocaleString()}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default ShortenerPage;
