import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

let cachedToken = null;

export async function getAuthToken() {
  if (cachedToken) return cachedToken;

  const res = await axios.post(`${process.env.EVAL_BASE_URL}/auth`, {
    email: process.env.EMAIL,
    name: process.env.NAME,
    rollNo: process.env.ROLLNO,
    accessCode: process.env.ACCESS_CODE,
    clientID: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET
  });

  cachedToken = res.data.access_token || res.data.accessToken;
  return cachedToken;
}
