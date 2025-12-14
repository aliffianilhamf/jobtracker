import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";
import { connectDB, disconnectDB } from "./config/database";
import authRoutes from "./routes/authRoutes";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger";
import jobRoutes from "./routes/jobRoutes";
import aiRoutes from "./routes/aiRoutes";
import userRoutes from "./routes/userRoutes";
import path from "path";

const app = express();
const server = http.createServer(app);

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// auth routes

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
// AI routes
app.use("/api/ai", aiRoutes);
app.use("/api/users", userRoutes);

try {
  connectDB().catch((err) => {
    console.error("Failed to connect to the database:", err);
    process.exit(1); // Exit the process with an error code
  });
  const PORT = process.env.PORT || 5000;

  server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
} catch (err) {
  console.error("Error during server setup:", err);
}
