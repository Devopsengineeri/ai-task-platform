import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoute from "./routes/authRoute.js";
import taskRoute from "./routes/taskRoute.js";
import rateLimiter from "./middlewares/rateLimiter.js";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
const app = express();
const PORT = process.env.PORT || 5000;

dotenv.config();
connectDB();

app.get("/", (req, res) => {
  res.send("hello Welcome to you world");
});
// Security middlewares
app.use(helmet());
// Parse JSON bodies
app.use(express.json());
// Apply rate limiter to all requests
app.use(rateLimiter);
// CORS configuration
const allowedOrigins = ["http://localhost:3000", "http://localhost:5173"];

app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS not allowed"));
      }
    },
    credentials: true,
  }),
);
app.use(morgan("dev"));
// Routees
app.use("/api/auth", authRoute);
app.use("/api/tasks", taskRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
