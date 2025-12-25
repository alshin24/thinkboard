import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import notesRoute from "./routes/notesRoute.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "../middleware/rateLimiter.js";

dotenv.config();

console.log(process.env.MONGO_URI);

const app = express();
const PORT = process.env.PORT || 3000;

// middleware to parse JSON request bodies
app.use(cors(
  {origin: "http://localhost:5173"}
));
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(rateLimiter);

app.use("/api/notes", notesRoute);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
