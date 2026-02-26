const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const app = express();
const cors = require("cors");
const corsOptions = {
  origin: ["http://localhost:5173"],
};

app.use(cors(corsOptions));
app.use(express.json());

app.post("/api/recipe", async (req, res) => {
  try {
    const { ingredients } = req.body;
    const ingredientsString = ingredients.join(", ");

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        body: JSON.stringify({
          model: "llama-3.1-8b-instant",
          messages: [
            {
              role: "system",
              content: "You are a helpful recipe assistant.",
            },
            {
              role: "user",
              content: `I have ${ingredientsString}. Give me a recipe.`,
            },
          ],
          temperature: 0.6,
          max_tokens: 600,
        }),
      }
    );
    const data = await response.json();

    if (!response.ok) {
      console.error(data);
      return res.status(500).json({ error: "Groq API error" });
    }
    res.json({
      recipe: data.choices[0].message.content,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(4000, () => {
  console.log("Server running on http://localhost:4000");
});
