const express = require("express");
const router = express.Router();
const { chatbotData, defaultResponse } = require("../data/chatbotData");

// POST /api/chatbot — get a chatbot response
router.post("/", (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  const userMessage = message.toLowerCase().trim();

  // Find the best matching response
  const match = chatbotData.find((entry) =>
    entry.keywords.some((keyword) => userMessage.includes(keyword))
  );

  const reply = match ? match.response : defaultResponse;
  res.json({ reply });
});

module.exports = router;
