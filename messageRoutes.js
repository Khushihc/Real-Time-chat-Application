// routes/messageRoutes.js
const express = require("express");
const router = express.Router();
const db = require("../db");

// ✅ Get all messages from a room
router.get("/room/:room", (req, res) => {
  const { room } = req.params;
  const sql = `
    SELECT m.id, m.message, m.created_at, u.username
    FROM messages m
    JOIN users u ON m.user_id = u.id
    WHERE m.room = ?
    ORDER BY m.created_at ASC
  `;
  db.query(sql, [room], (err, results) => {
    if (err) {
      console.error("Error fetching messages:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(results);
  });
});

// ✅ Save a new message
router.post("/", (req, res) => {
  const { room, userId, message } = req.body;

  if (!room || !userId || !message) {
    return res.status(400).json({ error: "room, userId & message required" });
  }

  const sql = "INSERT INTO messages (room, user_id, message) VALUES (?, ?, ?)";
  db.query(sql, [room, userId, message], (err, result) => {
    if (err) {
      console.error("Error inserting message:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ success: true, id: result.insertId });
  });
});

module.exports = router;
