import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "./models/User.js";
import productRoute from "./routes/ProductRoute.js";
import contactRoute from "./routes/ContactRoute.js";
import categoryRoute from "./routes/CategoryRoute.js";
import addToCartRoute from "./routes/AddToCartRoute.js";
import orderRoute from "./routes/order.js";

dotenv.config();

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use("/upload", express.static("upload"));
app.use("/api/products", productRoute);
app.use("/api/contact", contactRoute);
app.use("/api/category", categoryRoute);
app.use("/api/cart", addToCartRoute);
app.use("/api/order", orderRoute);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Connected To MongoDB");
  })
  .catch((error) => {
    console.log(error);
  });

app.get("/", (req, res) => {
    res.send("Hello");
});

app.post("/register", async (req, res) => {
  try {

    const {
      fullName,
      email,
      password,
      phone
    } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        message: "User Already Exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password,10);

    const user = new User({
      fullName,
      email,
      phoneNumber: phone,
      password: hashedPassword,
    });

    await user.save();

    return res.status(200).json({
      message: "Registration Successfully",
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });

  }
});

app.post("/login", async (req, res) => {
  try {

    const {
      email,
      password,
    } = req.body;

    const existingUser = await User.findOne({
      email,
    });

    if (!existingUser) {
      return res.status(400).json({
        message: "Invalid Email",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      existingUser.password
    );

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        userId: existingUser._id,
        role: existingUser.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return res.status(200).json({
      message: "Login Successfully",
      token,
      user: {
        fullName: existingUser.fullName,
        email: existingUser.email,
        role: existingUser.role,
      },
    });

  } catch (error) {

    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });

  }
});

app.listen(3000, () => {
  console.log("Server Running On Port 3000");
});

export default app;
