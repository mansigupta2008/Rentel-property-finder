require("dotenv").config();
const express = require("express");
const path = require("path"); 
const connectDB = require("./config/db");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const userRoutes = require("./routes/user.routes");
const propertyRoutes = require("./routes/property.routes");
const bookingRoutes = require("./routes/booking.routes");
const wishlistRoutes = require("./routes/wishlist.routes");
const reviewRoutes = require("./routes/review.routes");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/property", propertyRoutes);
app.use("/api/booking", bookingRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/review", reviewRoutes);

app.get("/", (req, res) => {
  res.send("API Running...");
});

app.use((err, req, res, next) => {

  const status = err.status || 500;
  console.error(`[${new Date().toISOString()}] Error:`, err.stack);
  res.status(status).json({
    success: false,
    message: err.message || "Internal Server Error"
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    console.log(" Database Connected Successfully");

    const server = app.listen(PORT, () => {
      console.log(` Server running on http://localhost:${PORT}`);
    });

    process.on("SIGINT", () => {
      server.close(() => {
        console.log("Process terminated. Server and DB connection closed.");
        process.exit(0);
      });
    });

  } catch (error) {
    console.error(" Server failed to start:", error.message);
    process.exit(1);
  }
};

startServer();