import { Router } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entity/User";
import { Product } from "../entity/Product";
import { authenticateToken, AuthRequest } from "../middleware/auth";

const router = Router();

// Update Profile
router.put("/profile", authenticateToken, async (req: AuthRequest, res) => {
  const { name, phone, location } = req.body;
  const id = req.user.id;

  if (!id) {
    return res.status(401).json({ message: "Invalid session" });
  }

  try {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({ where: { id } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (name) user.name = name;
    if (phone !== undefined) user.phone = phone;
    if (location !== undefined) user.location = location;

    await userRepo.save(user);

    return res.status(200).json({ user });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// Update Password
router.put("/password", authenticateToken, async (req: AuthRequest, res) => {
  const { currentPassword, newPassword } = req.body;
  const id = req.user.id;

  if (!id || !currentPassword || !newPassword) {
    return res.status(400).json({ message: "currentPassword and newPassword are required" });
  }

  try {
    const userRepo = AppDataSource.getRepository(User);
    const user = await userRepo.findOne({ where: { id } });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Verify current password literally, since we didn't encrypt
    if (user.password !== currentPassword) {
      return res.status(401).json({ message: "Incorrect current password" });
    }

    user.password = newPassword;
    await userRepo.save(user);

    return res.status(200).json({ message: "Password updated successfully" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// GET farmer profile by ID (Public)
router.get("/farmer/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const userRepo = AppDataSource.getRepository(User);
    const farmer = await userRepo.findOne({ 
        where: { id, role: "farmer" as any },
        select: ["id", "name", "email", "phone", "location"]
    });

    if (!farmer) {
      return res.status(404).json({ message: "Farmer not found" });
    }

    // Also get their products
    const productRepo = AppDataSource.getRepository(Product);
    const products = await productRepo.find({ where: { farmerId: id } });

    return res.status(200).json({ farmer, products });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
