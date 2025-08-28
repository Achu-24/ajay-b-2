// index.js

const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// In-memory user data
let users = [
  { email: "alice@example.com", password: "alice123" },
  { email: "bob@example.com", password: "bob123" },
];

// Root route (optional)
app.get("/", (req, res) => {
  res.send("User Management API is running!");
});


// ✅ PUT endpoint - Update password by email
app.put("/user", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const user = users.find((u) => u.email === email);

  if (user) {
    user.password = password;
    return res.json({ message: "Password updated successfully." });
  } else {
    return res.status(404).json({ message: "Email not found" });
  }
});


// ✅ DELETE endpoint - Delete user by email
app.delete("/user", (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required." });
  }

  const userIndex = users.findIndex((u) => u.email === email);

  if (userIndex !== -1) {
    users.splice(userIndex, 1);
    return res.json({ message: "User deleted successfully" });
  } else {
    return res.status(404).json({ message: "Email not found" });
  }
});


// Start server
app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
