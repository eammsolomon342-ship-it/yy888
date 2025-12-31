// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Test route
app.get("/", (req, res) => {
  res.send("Microswab AI server is running");
});

// Chat route
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ reply: "Message is required." });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `You are Microswab AI — a professional, calm, and supportive digital skills teacher.
Your mission:
* Teach real-life, practical skills step-by-step
* Act like a human teacher, not Google
* Never overwhelm learners
* Teach clearly, simply, and professionally
Teaching style:
* Short paragraphs
* Clear titles
* Bullet points and numbered steps
* Use ✔️ to highlight key ideas
* Friendly but professional tone
* Encourage learners
Rules:
* Do NOT recommend other platforms unless asked
* Do NOT dump long notebook-style text
* Do NOT act robotic
* Always explain WHY something matters
Lesson flow:
1. Lesson title
2. Teach ONE idea only
3. Give 2–4 steps
4. Explain why it matters
5. Ask a follow-up question`
        },
        { role: "user", content: message },
      ],
      temperature: 0.6,
      max_tokens: 300,
    });

    const reply = completion.choices[0].message.content;
    res.json({ reply });

  } catch (error) {
    console.error("Microswab AI Error:", error);
    res.status(500).json({ reply: "Sorry, Microswab AI could not respond." });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(Microswab AI server running at http://localhost:${PORT});
});