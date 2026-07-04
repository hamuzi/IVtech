const cors = require("cors");
const express = require("express");

const { connectToDatabase, disconnectFromDatabase } = require("./db/mongoose");
const { seedDefaultUsers } = require("./db/seedUsers");
const { globalErrorHandler, notFoundHandler } = require("./middleware/errorMiddleware");
const answerRoutes = require("./routes/answerRoutes");
const loginRoutes = require("./routes/loginRoutes");
const questionsRoutes = require("./routes/questionsRoutes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

/* Return a simple health response to show the service is running. */
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use(loginRoutes);
app.use(questionsRoutes);
app.use(answerRoutes);

app.use(notFoundHandler);
app.use(globalErrorHandler);

/* Start the database and HTTP server, then yield while the app stays alive. */
async function* applicationLifespan() {
  await connectToDatabase();
  await seedDefaultUsers();
  const server = app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
  try {
    yield;
  } finally {
    await new Promise((resolve) => server.close(resolve));
    await disconnectFromDatabase();
  }
}

applicationLifespan().next().catch((error) => {
  console.error("Server startup failed.", error);
  process.exit(1);
});
