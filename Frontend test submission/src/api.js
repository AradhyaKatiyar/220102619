// frontend-test-submission/src/api.js
import axios from "axios";

const BASE_URL = "http://localhost:5001/api"; // NOTE: 5001, NOT 5000

export const shortenUrls = (urls) => axios.post(`${BASE_URL}/shorten`, { urls });

export const getStats = () => axios.get(`${BASE_URL}/stats`);
