// server.js
import express from "express";
import fetch from "node-fetch"; // npm install node-fetch
import cors from "cors";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// === Replace with your Google Gemini API key ===
const GOOGLE_GEMINI_API_KEY = "AIzaSyBsITM7ND1UUgAT_iZ7omhYncOJf5Niox4";

app.post("/ai", async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ reply: "No message sent" });

  try {
    // Gemini API request
    const apiUrl = "https://gemini.googleapis.com/v1/responses:generate"; // example endpoint
    const body = {
      prompt: message,
      temperature: 0.7,
      max_output_tokens: 300
    };

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GOOGLE_GEMINI_API_KEY}`
      },
      body: JSON.stringify(body)
    });

    const data = await response.json();

    // extract AI response text
    let aiReply = data.output_text || "Sorry, Microswab AI could not respond.";

    return res.json({ reply: aiReply });
  } catch (err) {
    console.error("AI error:", err);
    return res.json({ reply: "Sorry, Microswab AI could not respond." });
  }
});

app.listen(PORT, () => console.log(`Microswab AI server running on http://localhost:${PORT}`));
