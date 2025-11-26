import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./database/db.js";

// Load environment variables from .env file
dotenv.config();

const app = express();

const port = process.env.PORT;

// Create a GET route
app.get("/", (req, res) => {
  res.send("server is working");
});

// Start server
// app.listen(port, () => {
//   console.log(`server is running on http://localhost:${port}`);
// });

// First connect DB
connectDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("Database connection failed:", err);
  });
