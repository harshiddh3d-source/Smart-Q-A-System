const express = require("express");
const router = express.Router();

const db = require("../config/db");

// Save Feedback
router.post("/add", async (req, res) => {
  try {

    const {
      question,
      answer,
      feedback,
    } = req.body;

    await db.execute(
      `
      INSERT INTO feedback
      (
        question,
        answer,
        feedback
      )
      VALUES (?, ?, ?)
      `,
      [
        question,
        answer,
        feedback,
      ]
    );

    res.json({
      success: true,
      message: "Feedback saved",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
});

module.exports = router;