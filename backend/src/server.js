
import express from "express";
import { ENV } from "./lib/env.js";
import cors from "cors";
import { connectDB } from "./lib/db.js";
import { serve } from "inngest/express";
import { clerkMiddleware } from "@clerk/express";

import { inngest, functions } from "./lib/inngest.js";

import chatRoutes from "./routes/chatRoutes.js";
import sessionRoutes from "./routes/sessionRoute.js";

const app = express();

// Allowed frontend origins
const allowedOrigins = [
  ENV.CLIENT_URL,
  "https://talent-iqapp.netlify.app",
  "http://localhost:5173",
];

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests without an Origin header
      if (!origin) {
        return callback(null, true);
      }

      // Allow configured origins
      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      // Allow Netlify deploy-preview URLs
      const isNetlifyPreview =
        /^https:\/\/[a-z0-9-]+--talent-iqapp\.netlify\.app$/.test(origin);

      if (isNetlifyPreview) {
        return callback(null, true);
      }

      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

// Middleware
app.use(express.json());
app.use(clerkMiddleware());

// Health check
app.get("/", (req, res) => {
  res.status(200).send("Talent-IQ Backend is running");
});

app.get("/health", (req, res) => {
  res.status(200).json({
    msg: "api is running",
  });
});

// Inngest
app.use(
  "/api/inngest",
  serve({
    client: inngest,
    functions,
  })
);

// API routes
app.use("/api/chat", chatRoutes);
app.use("/api/sessions", sessionRoutes);

// Start server
const startServer = async () => {
  try {
    await connectDB();

    app.listen(ENV.PORT, () => {
      console.log("Server is running on port:", ENV.PORT);
    });
  } catch (error) {
    console.error("💥 Error starting the server:", error);
    process.exit(1);
  }
};

startServer();
