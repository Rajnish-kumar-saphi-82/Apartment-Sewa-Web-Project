import express, { Application, Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import cors from "cors";
import os from "os";
import path from "path";
import { PORT } from "./configs/constant.js";
import authRoutes from "./routes/auth.route.js";
import adminUserRoutes from "./routes/admin-user.route.js";
import dashboardRoutes from "./routes/dashboard.route.js";
import kycEmergencyRoutes from "./routes/kyc-emergency.route.js";
import uploadRoutes from "./routes/upload.route.js";
import chatRoutes from "./routes/chat.route.js";
import paymentRoutes from "./routes/payment.route.js";
import { connectToMongoDB } from "./database/mongodb.js";
import { ApiResponseHelper } from "./utils/apihelper.util.js";
import passport from "./configs/passport.js";

dotenv.config();

const app: Application = express();

// const corsOptions = {
//   origin: [
//     "http://localhost:8000",
//     "https://localhost:3000",
//     "http://localhost:3001",
//   ],
//   credentials: true,
//   optionsSuccessStatus: 200,
// };

const allowedOrigins = [
  "http://localhost:3000",
  "https://localhost:3000",
  "http://localhost:3001",
  "http://localhost:8000",
  "https://apartment-sewa-web-project.vercel.app",
  process.env.FRONTEND_URL,
].filter(Boolean) as string[];

const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions)); 

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));
app.use(passport.initialize());




app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/api/v1/auth", authRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", authRoutes);
app.use("/api/users/profile", authRoutes);
app.use("/api/v1/admin/users", adminUserRoutes);
app.use("/api/v1/dashboard", dashboardRoutes);
app.use("/api/v1", kycEmergencyRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/v1/chat", chatRoutes);
app.use("/api/v1/payment", paymentRoutes);
app.use("/api", dashboardRoutes);

app.get("/", (req: Request, res: Response) => {
  return res.json({
    message: "Apartment Sewa API is running!",
    version: "1.0.0",
    status: "healthy",
    endpoints: {
      auth: "/api/v1/auth",
      adminUsers: "/api/v1/admin/users",
      dashboard: "/api/v1/dashboard",
    },
  });
});

app.use((req: Request, res: Response) => {
  return res.status(404).json({
    success: false,
    message: "API endpoint not found",
    path: req.path,
  });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error("Error:", err);
  const status = err?.status || 400;
  return ApiResponseHelper.error(
    res,
    err.message || "Internal Server Error",
    status,
  );
});

const startServer = async () => {
  try {
    await connectToMongoDB();

    const host = process.env.HOST || "0.0.0.0";
    app.listen(PORT, host, () => {
      const lanIps = Object.values(os.networkInterfaces())
        .flat()
        .filter((net) => net && net.family === "IPv4" && !net.internal)
        .map((net) => net!.address);

      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Listening on all interfaces (0.0.0.0:${PORT}) for phone/emulator access`);
      lanIps.forEach((ip) => {
        console.log(`  → Phone URL: http://${ip}:${PORT}/api`);
      });
    });
  } catch (error) {
    console.error("Failed to start server", error);
  }
};

if (process.env.NODE_ENV !== "test") {
  startServer();
}

export default app;
