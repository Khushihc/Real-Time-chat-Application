// db.js
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // change if needed
  password: "12345678",        // change if needed
  database: "chatapp" // ensure this exists
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection error:", err.message);
    process.exit(1);
  }
  console.log("✅ MySQL connected");
});

module.exports = db;
