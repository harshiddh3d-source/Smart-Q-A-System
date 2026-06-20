const webSearch =
  require(
    "../services/webSearch"
  );
const askGemini =
  require(
    "../services/geminiService"
  );
const express = require("express");
const router = express.Router();

const searchKnowledge =
  require("../services/searchKnowledge");

const db =
  require("../config/db");

router.post("/ask", async (req, res) => {
  try {

    const {
      question,
      language = "English",
    } = req.body;

    const knowledge =
      await searchKnowledge(
        question
      );

    let answer = "";

    {

      const pdfContext =
        knowledge
          .map(
            (item) =>
              item.content
          )
          .join("\n\n");

      const webContext =
        await webSearch(
          question
        );

      const finalContext =
      `
      PDF KNOWLEDGE:
      ${pdfContext}

      WEB KNOWLEDGE:
      ${webContext}
      `;

      if (
        language === "Hindi"
      ) {

        answer =
          await askGemini(
            `Answer in Hindi: ${question}`,
            finalContext
          );
          console.log("QUESTION:", question);
          console.log("ANSWER:", answer);

      } else {

        answer =
          await askGemini(
            question,
            finalContext
          );
          console.log("QUESTION:", question);
          console.log("ANSWER:", answer);
      }

    }if (
      !answer ||
      answer.trim() === ""
    ) {

      answer =
        language === "Hindi"
          ? "उत्तर नहीं मिला।"
          : "No answer found.";

    }

    await db.execute(
      `
      INSERT INTO chat_history
      (
        question,
        answer
      )
      VALUES (?, ?)
      `,
      [
        question,
        answer,
      ]
    );

    res.json({
      success: true,
      answer,
      knowledgeFound:
        knowledge.length > 0,
      chunksUsed:
        knowledge.length,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message:
        error.message,
    });

  }
});

module.exports = router;