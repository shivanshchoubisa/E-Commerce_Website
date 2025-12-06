import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import * as dotenv from "dotenv";

// Import Routes
import UserRouter from "./routes/User.js";
import ProductRoutes from "./routes/Products.js";

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 8080;

// ==================== Middleware ====================
app.use(cors());
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));

// Request logging middleware (optional, for debugging)
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// ==================== Routes ====================

// Health check and root route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "E-commerce API Server",
    status: "running",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      user: "/api/user",
      products: "/api/products"
    }
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  const dbStatus = mongoose.connection.readyState === 1 ? "connected" : "disconnected";
  res.status(200).json({
    status: "ok",
    database: dbStatus,
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use("/api/user", UserRouter);
app.use("/api/products", ProductRoutes);

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    status: 404,
    message: `Route ${req.method} ${req.path} not found`,
    availableRoutes: {
      user: {
        signup: "POST /api/user/signup",
        signin: "POST /api/user/signin",
        cart: "GET/POST/PATCH /api/user/cart",
        order: "GET/POST /api/user/order",
        favorite: "GET/POST/PATCH /api/user/favorite"
      },
      products: {
        getAll: "GET /api/products",
        getById: "GET /api/products/:id",
        add: "POST /api/products/add"
      }
    }
  });
});

// ==================== Error Handler ====================
// Must be after all routes
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = err.message || "Something went wrong";
  
  // Log the error for debugging
  console.error("Error occurred:", {
    status,
    message,
    path: req.path,
    method: req.method,
    error: err.stack || err,
  });
  
  return res.status(status).json({
    success: false,
    status,
    message,
  });
});

// ==================== Database Connection ====================
const connectDB = () => {
  if (!process.env.MODNO_DB) {
    console.error("❌ ERROR: MODNO_DB environment variable is not set!");
    console.error("Please create a .env file in the server directory with:");
    console.error("MODNO_DB=your_mongodb_connection_string");
    console.error("JWT=your_jwt_secret_key");
    process.exit(1);
  }

  if (!process.env.JWT) {
    console.warn("⚠️  WARNING: JWT environment variable is not set!");
    console.warn("JWT authentication will not work without JWT secret.");
  }

  mongoose.set("strictQuery", true);
  mongoose
    .connect(process.env.MODNO_DB)
    .then(() => {
      console.log("✅ Connected to MongoDB");
      console.log(`   Database: ${mongoose.connection.name}`);
    })
    .catch((err) => {
      console.error("❌ Failed to connect to MongoDB");
      console.error(err.message);
      console.error("\nPlease check:");
      console.error("1. MongoDB is running (if using local MongoDB)");
      console.error("2. Your connection string in .env file is correct");
      console.error("3. Network access is configured (if using MongoDB Atlas)");
      process.exit(1);
    });
};

// ==================== Server Startup ====================
const startServer = async () => {
  try {
    console.log("🚀 Starting server...");
    
    // Connect to database
    connectDB();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`✅ Server started successfully`);
      console.log(`   Port: ${PORT}`);
      console.log(`   URL: http://localhost:${PORT}`);
      console.log(`   Health: http://localhost:${PORT}/health`);
      console.log(`   API: http://localhost:${PORT}/api`);
      console.log("\n📝 Available endpoints:");
      console.log("   GET  / - API information");
      console.log("   GET  /health - Health check");
      console.log("   POST /api/user/signup - User registration");
      console.log("   POST /api/user/signin - User login");
      console.log("   GET  /api/products - Get all products");
      console.log("   POST /api/products/add - Add products");
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);
    process.exit(1);
  }
};

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("❌ Unhandled Promise Rejection:", err);
  process.exit(1);
});

// Handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.error("❌ Uncaught Exception:", err);
  process.exit(1);
});

// Start the server
startServer();
