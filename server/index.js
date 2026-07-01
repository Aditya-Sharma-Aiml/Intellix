import "dotenv/config";

import express from "express";
import connectDb from "./config/connectDb.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

// Import validation and error handling
import { validateEnv } from "./utils/validateEnv.js";
import { errorMiddleware } from "./utils/errorHandler.js";

// Import routes
import authRouter from "./routes/auth.route.js";
import userRouter from "./routes/user.route.js";
import interviewRouter from "./routes/interview.route.js";
import paymentRouter from "./routes/payment.route.js";

// Validate environment variables
validateEnv();

const app = express();

// Security middleware
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        connectSrc: [
          "'self'",
          "https://intellix-ai-aditya.onrender.com",
          "http://localhost:8000",
        ],
      },
    },
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
); // Security headers

// CORS with validation
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://intellix-ai-aditya.onrender.com",
  process.env.FRONTEND_URL || "https://intellix-ai-aditya.onrender.com",
];

console.log("🔐 Allowed CORS Origins:", allowedOrigins);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.error("❌ CORS blocked origin:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
    exposedHeaders: ["X-Total-Count"],
    maxAge: 86400,
  }),
);

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per windowMs
  message: "Too many requests, please try again later",
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5, // 5 attempts per 15 minutes
  skipSuccessfulRequests: true,
});

app.use(limiter); // Apply to all routes
app.use("/api/auth/", authLimiter); // Stricter on auth

// Body parsing middleware
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cookieParser());

// Explicit OPTIONS handler for CORS preflight
app.options(
  /.*/,
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.error("❌ CORS blocked origin on OPTIONS:", origin);
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  }),
);

// Routes (CORS is already handled above via app.use(cors()))
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/interview", interviewRouter);
app.use("/api/payment", paymentRouter);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date() });
});

// Test endpoint to verify API connectivity
app.get("/api/test", (req, res) => {
  console.log("🧪 Test endpoint called");
  console.log("Origin:", req.headers.origin);
  console.log("User-Agent:", req.headers["user-agent"]);

  res.json({
    success: true,
    message: "API is working correctly",
    timestamp: new Date(),
    environment: process.env.NODE_ENV,
    corsHeaders: {
      "Access-Control-Allow-Origin": req.headers.origin,
      "Access-Control-Allow-Credentials": "true",
    },
  });
});

// Debug endpoint
app.post("/api/test/auth", (req, res) => {
  console.log("🧪 Test auth endpoint called");
  console.log("Request body:", req.body);
  console.log("Origin:", req.headers.origin);

  res.json({
    success: true,
    message: "Auth endpoint is responding",
    received: req.body,
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// Error handling middleware (must be last)
app.use(errorMiddleware);

const PORT = process.env.PORT || 8000;
const NODE_ENV = process.env.NODE_ENV || "development";

const server = app.listen(PORT, () => {
  const baseUrl =
    NODE_ENV === "production"
      ? process.env.BACKEND_URL || "https://intellix-ai-aditya.onrender.com"
      : `http://localhost:${PORT}`;

  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📍 Server URL: ${baseUrl}`);
  console.log(`🌍 Environment: ${NODE_ENV}`);

  // Connect to database (non-blocking, will retry on failure)
  connectDb().catch((err) => {
    console.error("Initial DB connection failed, retrying...", err.message);
  });
});

// Handle server errors
server.on("error", (err) => {
  console.error("❌ Server error:", err);
  process.exit(1);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down gracefully...");
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});
