import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const RedirectHandler = () => {
  const { shortCode } = useParams();
  const navigate = useNavigate();
  const BASE_URL = "http://localhost:5001";

  useEffect(() => {
    const redirect = async () => {
      try {
        // hit backend to get redirect
        const res = await axios.get(`${BASE_URL}/${shortCode}`, { maxRedirects: 0 });
        // backend will redirect, but axios won't follow automatically
        // so we just navigate
        if (res?.data?.originalUrl) {
          window.location.href = res.data.originalUrl;
        }
      } catch (err) {
        console.error("Redirect failed", err);
        navigate("/"); // fallback to home
      }
    };
    redirect();
  }, [shortCode, navigate]);

  return <p>Redirecting...</p>;
};

export default RedirectHandler;
