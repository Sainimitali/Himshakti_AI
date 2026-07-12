// IMPORTANT: dotenv/config must be the very first import.
// ES module imports are hoisted, so if we import other modules first,
// they may read process.env before .env is actually loaded.
import "dotenv/config";

import express from "express";
import cors from "cors";
import session from "express-session";
import connectDB from "./config/db.js";
import passport from "./config/passport.js";
import descriptionRoutes from "./routes/descriptions.js";
import authRoutes from "./routes/auth.js";

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

// Middleware
app.use(cors({ origin: CLIENT_URL, credentials: true }));
app.use(express.json());

// Session is only used to protect the brief Google/GitHub OAuth handshake
// (the "state" param) — everyday API auth is fully stateless via JWT.
app.use(
  session({
    secret: process.env.SESSION_SECRET || "himshakti-oauth-session-secret",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 5 * 60 * 1000 }, // 5 minutes is plenty for an OAuth redirect round-trip
  })
);
app.use(passport.initialize());
app.use(passport.session());

// Connect to MongoDB
connectDB();

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/descriptions", descriptionRoutes);

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", message: "HimShakti AI backend is running 🏔️" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
