require("dotenv").config();
console.log("KEY STARTS WITH:",
  process.env.GEMINI_API_KEY?.substring(0, 10)
);
const express = require("express");
const cors = require("cors");

const chatRoutes = require("./routes/chatRoutes");
const knowledgeRoutes = require("./routes/knowledgeRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const feedbackRoutes = require("./routes/feedbackRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/chat", chatRoutes);

app.use(
  "/api/knowledge",
  knowledgeRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/feedback",
  feedbackRoutes
);

// Test Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Smart Q&A Backend Running",
  });
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});