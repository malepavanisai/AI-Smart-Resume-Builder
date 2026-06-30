const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/improve", async (req, res) => {
  try {
    const { text } = req.body;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          {
            role: "system",
            content:
              "You are an expert ATS resume writer. Improve resumes professionally.",
          },
          {
            role: "user",
            content: `
You are an expert ATS Resume Reviewer.

The user has already written a resume.

Resume Content:
${text}

IMPORTANT RULES:
1. DO NOT generate a new resume.
2. DO NOT use placeholders like [Your Name] or [University].
3. DO NOT invent new sections.
4. ONLY review the given content.
5. Return only improvement suggestions.
6. Give 5-8 bullet points.
7. Mention stronger action verbs if needed.
8. Suggest ATS improvements.
9. Keep every point short.

Example Output:

• Replace "student developer" with "Aspiring Front-End Developer".

• Mention React, JavaScript, HTML and CSS separately in Skills.

• Add measurable achievements.

• Add GitHub project links.

• Use stronger action verbs like Designed, Developed, Implemented.

Return only the bullet points.
`,
          },
        ],
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({
      generated_text: response.data.choices[0].message.content,
    });
  } catch (error) {
    console.error(
      error.response?.data || error.message
    );

    res.status(500).json({
      error:
        error.response?.data || error.message,
    });
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});