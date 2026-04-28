const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const users = [
  {
    email: "admin@company.com",
    password: "1234",
    role: "admin"
  },
  {
    email: "employee@company.com",
    password: "1234",
    role: "employee"
  }
];

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email && u.password === password
  );

  if (user) {
    res.json({
      success: true,
      role: user.role,
      message: "Login Successful"
    });
  } else {
    res.json({
      success: false,
      message: "Invalid Credentials"
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

app.get("/", (req, res) => {
  res.send("Backend Running Successfully");
});