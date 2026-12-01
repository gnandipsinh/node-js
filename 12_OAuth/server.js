import express from "express";
import httpError from "./middleware/httpError.js";
import connectDB from "./config/DB.js";

import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "hello from server" });
});

app.use((req, res, next) => {
  return next(new httpError("request routes not found", 404));
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(new httpError(error));
  }

  res
    .status(error.statusCode || 500)
    .json({ message: "internal server error" });
});

const port = process.env.PORT || 5000;

async function startServer() {
  try {
    const connect = await connectDB();

    if (!connect) {
      throw new Error("failed to connect db");
    }

    app.listen(port, (err) => {
      if (err) {
        return console.log(err.message);
      }

      console.log(`server running port ${port}`);
    });

  } catch (error) {
    console.log(error.message);
  }
}

startServer();