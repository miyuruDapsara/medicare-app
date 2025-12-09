import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";


import userRoutes from "./routes/users.js";
import authRoutes from "./routes/auth.js";
import doctorRoutes from "./routes/doctors.js";
import reviewRoutes from "./routes/reviews.js";
import bookingRoutes from "./routes/bookings.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 8000;


app.get("/", (req, res) => {
  res.send("Api is working");
});

// database connection
mongoose.set("strictQuery", false);
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB database is connected");
  } catch (err) {
    console.log("MongoDB database connection failed");
  }
};

// middleware
app.use(express.json());

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/doctors", doctorRoutes);
app.use("/api/v1/reviews", reviewRoutes);
app.use("/api/v1/bookings", bookingRoutes);

app.listen(port, () => {
  connectDB();
  console.log("Server is running on port " + port);
});
