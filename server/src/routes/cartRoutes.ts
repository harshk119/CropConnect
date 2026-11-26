import { Router } from "express";
import { AppDataSource } from "../data-source";
import { CartItem } from "../entity/CartItem";
import { authenticateToken, AuthRequest } from "../middleware/auth";

const router = Router();

// GET user's cart
router.get("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const cartRepo = AppDataSource.getRepository(CartItem);
    const userId = req.user.id;
    
    const items = await cartRepo.find({
      where: { userId },
      relations: ["product", "product.farmer"],
      order: { id: "ASC" }
    });

    return res.status(200).json({ items });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// ADD to cart
router.post("/add", authenticateToken, async (req: AuthRequest, res) => {
  const { productId } = req.body;
  const userId = req.user.id;

  if (!productId) {
    return res.status(400).json({ message: "Product ID required" });
  }

  try {
    const cartRepo = AppDataSource.getRepository(CartItem);
    
    // Check if exists
    let item = await cartRepo.findOne({ where: { userId, productId } });
    if (item) {
      item.quantity += 1;
    } else {
      item = cartRepo.create({ userId, productId, quantity: 1 });
    }

    await cartRepo.save(item);
    
    // Return full hydrated item
    const fullItem = await cartRepo.findOne({ 
        where: { id: item.id }, 
        relations: ["product", "product.farmer"] 
    });

    return res.status(201).json({ item: fullItem });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// REMOVE from cart
router.delete("/:id", authenticateToken, async (req: AuthRequest, res) => {
  const id = Number(req.params.id);
  const userId = req.user.id;

  try {
    const cartRepo = AppDataSource.getRepository(CartItem);
    const item = await cartRepo.findOne({ where: { id, userId } });
    
    if (!item) {
      return res.status(404).json({ message: "Cart item not found" });
    }

    await cartRepo.remove(item);
    return res.status(200).json({ message: "Item removed", id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
