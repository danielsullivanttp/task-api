const express = require("express");
const dbConnection = require("./db");

const usersRouter = require("./routes/users");
const tasksRouter = require("./routes/tasks");

const app = express();

function logger(req, res, next) {
  console.log(`${req.method} ${req.url}`);
  next();
}

app.use(express.json());
app.use(logger); // runs on every request that comes after this line

// ... your routes: app.get("/"), app.use("/api/tasks"), app.use("/api/users") ...

// Routes
app.get("/", (req, res) => {
  res.redirect("/api/tasks");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/users", usersRouter);
app.use("/api/tasks", tasksRouter);

// 404 catch-all
app.use((req, res) => {
  res.status(404).json({ error: " Api Route Not found" });
});


// Start server
dbConnection.sync().then(() => {
  app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
  });
});

// Error-handling middleware: FOUR params, and it lives LAST
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});
