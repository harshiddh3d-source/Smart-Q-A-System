const express = require("express");
const router = express.Router();
const db = require("../config/db");

router.get("/stats", async (req, res) => {
  try {
    const [[chatCount]] = await db.query(
      "SELECT COUNT(*) AS total FROM chat_history"
    );

    const [[knowledgeCount]] = await db.query(
      "SELECT COUNT(*) AS total FROM knowledge_base"
    );

    res.json({
      success: true,
      totalChats: chatCount.total,
      totalKnowledge: knowledgeCount.total,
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