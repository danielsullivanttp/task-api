const express = require("express");
const dbConnection  = require("./db");
const tasksRouter = require("./routes/tasks");
const usersRouter = require("./routes/users");

const app = express();

app.use(express.json());
app.use("/api/users", usersRouter);

app.use("/api/tasks", tasksRouter);
app.get("/", (req, res) => {
  res.redirect("/api/tasks");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});



dbConnection.sync().then(() => {
  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
});