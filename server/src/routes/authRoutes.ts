// import { Router } from "express";
// import { AppDataSource } from "../data-source";
// import { User } from "../entity/User";

// const router = Router();

// router.post("/login", async (req, res) => {
//   const { email, password, role } = req.body;

//   if (!email || !password || !role) {
//     return res.status(400).json({ message: "Email, password, and role are required" });
//   }

//   try {
//     const userRepo = AppDataSource.getRepository(User);
//     const user = await userRepo.findOne({ where: { email, role } });

//     if (!user || user.password !== password) {
//       return res.status(401).json({ message: "Invalid credentials or role" });
//     }

//     // Optionally create session/cookie here

//     return res.status(200).json({ user });
//   } catch (err) {
//     console.error(err);
//     return res.status(500).json({ message: "Server error" });
//   }
// });

// export default router;
import { Router } from "express";
import * as jwt from "jsonwebtoken";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";
import { authenticateToken, AuthRequest } from "../middleware/auth";

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "your-super-secret-key-123";

router.post("/login", async (req, res) => {
  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res
      .status(400)
      .json({ message: "Email, password, and role are required" });
  }

  try {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({ where: { email, role } });

    if (!user || user.password !== password) {
      return res.status(401).json({ message: "Invalid credentials or role" });
    }

    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });

    return res.status(200).json({ user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

router.post("/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res
      .status(400)
      .json({ message: "Name, email, password, and role are required" });
  }

  try {
    const userRepo = AppDataSource.getRepository(User);
    
    // Check if user already exists
    const existingUser = await userRepo.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: "User with this email already exists" });
    }

    // Create new user (using plain text password as per current login logic)
    const newUser = userRepo.create({
      name,
      email,
      password,
      role
    });

    await userRepo.save(newUser);

    const token = jwt.sign({ id: newUser.id }, JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });

    return res.status(201).json({ user: newUser });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  return res.status(200).json({ message: "Logged out successfully" });
});

router.get("/me", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const userRepo = AppDataSource.getRepository(User);
    // req.user is set by the authenticateToken middleware
    const user = await userRepo.findOne({ where: { id: req.user.id } });
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    
    return res.status(200).json({ user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
