import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/ask", async (req, res) => {
  const userMessage = req.body.message;

  // Add your GILLIX prompt here
  const prompt = `
You are GILLIX, a next-generation AI assistant...

User: ${userMessage}
`;

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": "Bearer YOUR_API_KEY",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "gpt-4.1-mini",
        input: prompt
      })
    });

    const data = await response.json();

    res.json({
      reply: data.output[0].content[0].text
    });

  } catch (err) {
    res.json({ reply: "❌ Error connecting to AI." });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));