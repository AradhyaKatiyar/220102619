import React from "react";

function UrlCard({ url }) {
  return (
    <div style={{ margin: "1rem 0", border: "1px solid #ddd", padding: "0.5rem" }}>
      <p>Short URL: <a href={`/${url.shortId}`}>{window.location.origin}/{url.shortId}</a></p>
      <p>Original: {url.longUrl}</p>
    </div>
  );
}

export default UrlCard;
