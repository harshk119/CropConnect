import "reflect-metadata";
import * as express from "express";
import * as cors from "cors";
import * as bodyParser from "body-parser";
import * as path from "path";
import * as cookieParser from "cookie-parser";
import { Request, Response } from "express";
import { AppDataSource } from "./data-source";
import authRoutes from "./routes/authRoutes";
import userRoutes from "./routes/userRoutes";
import productRoutes from "./routes/productRoutes";
import cartRoutes from "./routes/cartRoutes";
import orderRoutes from "./routes/orderRoutes";

const app = express();
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(bodyParser.json());

// Serve static uploaded files
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);


// Connect DB
AppDataSource.initialize()
  .then(() => {
    console.log("Database connected ✅");
  })
  .catch((err: any) => {
    console.error("Database connection error ❌", err);
  });
// Route

// app.get("/api/data", (req, res) => {
//   const userRepo = AppDataSource.getRepository(User);
//   const newUser = userRepo.create({ name: "John Doe", email: "john.doe@example.com" });
//   userRepo.save(newUser);
//   // res.json({ message: "This is some data from the server." });
//   res.json(newUser);
// });

// Port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
