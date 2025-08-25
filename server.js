const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.json());

const DATA_FILE = ".json";

// Helper function to read data
function readData() {
  return JSON.parse(fs.readFileSync(DATA_FILE));
}

// Helper function to write data
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

//  READ all users
app.get("/users", (req, res) => {
  const data = readData();
  res.json(data);
});

//  READ single user
app.get("/users/:id", (req, res) => {
  const data = readData();
  const user = data.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

//  CREATE new user
app.post("/users", (req, res) => {
  const data = readData();
  const newUser = {
    id: data.length ? data[data.length - 1].id + 1 : 1,
    name: req.body.name,
    age: req.body.age,
  };
  data.push(newUser);
  writeData(data);
  res.status(201).json(newUser);
});

//  UPDATE user
app.put("/users/:id", (req, res) => {
  const data = readData();
  const userIndex = data.findIndex(u => u.id === parseInt(req.params.id));

  if (userIndex === -1) return res.status(404).json({ message: "User not found" });

  data[userIndex] = { ...data[userIndex], ...req.body };
  writeData(data);
  res.json(data[userIndex]);
});

//  DELETE user
app.delete("/users/:id", (req, res) => {
  const data = readData();
  const newData = data.filter(u => u.id !== parseInt(req.params.id));

  if (data.length === newData.length) return res.status(404).json({ message: "User not found" });

  writeData(newData);
  res.json({ message: "User deleted successfully" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
