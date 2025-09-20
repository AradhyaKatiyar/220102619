import axios from "axios";

// Wrap everything inside an async function
async function register() {
  const registrationData = {
    email: "aradhyakatiyar8@gmail.com",
    name: "Aradhya Katiyar",
    mobileNo: "8052336680",
    githubUsername: "Aradhya Katiyar",
    rollNo: "1000018897",
    accessCode: "Skmnew"
  };

  try {
    const res = await axios.post(
      "http://20.244.56.144/evaluation-service/register",
      registrationData,
      { headers: { "Content-Type": "application/json" } }
    );

    console.log("✅ Registration successful!");
    console.log("clientID:", res.data.clientID);
    console.log("clientSecret:", res.data.clientSecret);
  } catch (err) {
    console.error("❌ Registration error:", err.response?.data || err.message);
  }
}

// Call the async function
register();
