import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { initDb } from "./db/database";
import authRoutes from "./routes/auth";
import groupRoutes from "./routes/groups";
import memberRoutes from "./routes/members";
import paymentRoutes from "./routes/payments";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/groups/:groupId/members", memberRoutes);
app.use("/api/groups/:groupId/payments", paymentRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "AjoFlow Backend is running 🚀" });
});

// Initialise DB and start server
async function startServer() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`🚀 AjoFlow Backend running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
}

startServer();
