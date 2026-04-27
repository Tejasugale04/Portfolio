const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const { sendContactEmail } = require("../utils/mailer");

// POST /api/contact — save a new contact message
router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const contact = await Contact.create({ name, email, subject, message });

    sendContactEmail({ name, email, subject, message }).catch((err) => {
      console.error("Failed to send contact email:", err.message);
    });

    res.status(201).json({ success: true, data: contact });
  } catch (error) {
    res.status(500).json({ error: "Server error. Please try again later." });
  }
});

// GET /api/contact — get all contact messages (admin use)
router.get("/", async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    res.status(500).json({ error: "Server error." });
  }
});

module.exports = router;
