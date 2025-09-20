import React, { useEffect, useState } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:5001/api";

const StatsPage = () => {
  const [stats, setStats] = useState([]);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/stats`);
      setStats(res.data);
    } catch (err) {
      console.error("Failed to fetch stats", err);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Shortened URLs Stats</h1>
      {stats.map((s, idx) => (
        <div key={idx} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <p>Original: {s.originalUrl}</p>
          <p>Short: <a href={s.shortUrl} target="_blank" rel="noreferrer">{s.shortUrl}</a></p>
          <p>Created At: {new Date(s.createdAt).toLocaleString()}</p>
          <p>Expires: {new Date(s.expiry).toLocaleString()}</p>
          <p>Clicks: {s.clicks.length}</p>
          {s.clicks.length > 0 && (
            <ul>
              {s.clicks.map((c, i) => (
                <li key={i}>{new Date(c.timestamp).toLocaleString()}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default StatsPage;
