const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const dotenv = require("dotenv");

const watchlistRoutes = require("./routes/watchlistRoutes");
const fundRoutes = require("./routes/fundRoutes");

const notFoundMiddleware = require("./middleware/notFoundMiddleware");
const errorMiddleware = require("./middleware/errorMiddleware");

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

app.use(express.json());

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

app.use("/api/watchlist", watchlistRoutes);
app.use("/api/funds", fundRoutes);

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
