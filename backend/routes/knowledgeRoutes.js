const multer = require("multer");
const pdfParse = require("pdf-parse");
const fs = require("fs");
const express = require("express");
const router = express.Router();

const db = require("../config/db");
const upload = multer({
  dest: "uploads/",
});
const {
  addDocument,
} = require(
  "../services/vectorStore"
);
// Add Knowledge
router.post("/add", async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
      });
    }

    const chunkSize = 1000;

    for (
      let i = 0;
      i < content.length;
      i += chunkSize
    ) {

      const chunk =
        content.substring(
          i,
          i + chunkSize
        );

      await db.execute(
        `
        INSERT INTO knowledge_base
        (
          title,
          content
        )
        VALUES (?, ?)
        `,
        [
          title,
          chunk
        ]
      );
      await addDocument(
        `${title}-${Date.now()}-${Math.random()}`,
        chunk,
        {
          title,
        }
      );

    }
    res.json({
      success: true,
      message: "Knowledge added successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Get All Knowledge
router.get("/all", async (req, res) => {
  try {

    const [rows] = await db.execute(
      `
      SELECT *
      FROM knowledge_base
      ORDER BY id DESC
      `
    );

    res.json({
      success: true,
      data: rows,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Delete Knowledge
router.delete("/delete/:id", async (req, res) => {
  try {

    const { id } = req.params;

    await db.execute(
      `
      DELETE FROM knowledge_base
      WHERE id = ?
      `,
      [id]
    );

    res.json({
      success: true,
      message: "Knowledge deleted successfully",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// Update Knowledge
router.put("/update/:id", async (req, res) => {
  try {

    const { id } = req.params;
    const { title, content } = req.body;

    await db.execute(
      `
      UPDATE knowledge_base
      SET title = ?, content = ?
      WHERE id = ?
      `,
      [title, content, id]
    );

    res.json({
      success: true,
      message: "Knowledge updated",
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});
// Upload PDF Knowledge
// Upload PDF Knowledge
router.post(
  "/upload-pdf",
  upload.single("pdf"),
  async (req, res) => {
    try {

      const dataBuffer =
        fs.readFileSync(
          req.file.path
        );

      const pdfData =
        await pdfParse(
          dataBuffer
        );

      const title =
        req.file.originalname;

      const content =
        pdfData.text
          .replace(/\r/g, " ")
          .replace(/\n/g, " ")
          .trim();

      const sentences =
        content.match(
          /[^.!?]+[.!?]+/g
        ) || [];

      let chunk = "";
      let chunkCount = 0;

      for (
        const sentence
        of sentences
      ) {

        if (
          chunk.length +
            sentence.length >
          1000
        ) {

          await db.execute(
            `
            INSERT INTO knowledge_base
            (
              title,
              content
            )
            VALUES (?, ?)
            `,
            [
              title,
              chunk.trim()
            ]
          );

          chunkCount++;

          chunk = sentence;

        } else {

          chunk +=
            " " +
            sentence;

        }

      }

      if (
        chunk.trim()
      ) {

        await db.execute(
          `
          INSERT INTO knowledge_base
          (
            title,
            content
          )
          VALUES (?, ?)
          `,
          [
            title,
            chunk.trim()
          ]
        );

        chunkCount++;

      }

      fs.unlinkSync(
        req.file.path
      );

      res.json({
        success: true,
        message:
          `PDF uploaded successfully. ${chunkCount} chunks created.`,
      });

    } catch (error) {

      console.error(
        error
      );

      res.status(500).json({
        success: false,
        message:
          error.message,
      });

    }
  }
);
module.exports = router;