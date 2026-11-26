import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Product } from "../entity/Product";
import { authenticateToken, AuthRequest } from "../middleware/auth";
import * as path from "path";
import multer = require("multer");

const storage = multer.diskStorage({
  destination: function (req: any, file: any, cb: any) {
    const uploadPath = path.join(process.cwd(), "uploads");
    cb(null, uploadPath);
  },
  filename: function (req: any, file: any, cb: any) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + "-" + file.originalname);
  }
});
const upload = multer({ 
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

const router = Router();

// GET all products for the public marketplace
router.get("/public", async (req, res) => {
  try {
    const productRepo = AppDataSource.getRepository(Product);
    const products = await productRepo.find({ 
        relations: ["farmer"],
        order: { id: "DESC" }
    });
    return res.status(200).json({ products });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// GET single product by slug for public view
router.get("/public/:slug", async (req, res) => {
  try {
    const productRepo = AppDataSource.getRepository(Product);
    const product = await productRepo.findOne({ 
        where: { slug: req.params.slug },
        relations: ["farmer"]
    });
    
    if (!product) {
        return res.status(404).json({ message: "Product not found" });
    }
    
    return res.status(200).json({ product });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// GET all products for the logged in farmer
router.get("/", authenticateToken, async (req: AuthRequest, res) => {
  try {
    const productRepo = AppDataSource.getRepository(Product);
    const farmerId = req.user.id;
    
    // Reverse chronological order for fresh items first
    const products = await productRepo.find({ 
        where: { farmerId },
        order: { id: "DESC" }
    });

    return res.status(200).json({ products });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// POST new product
router.post("/", authenticateToken, (req: AuthRequest, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ message: `Multer error: ${err.message}` });
    } else if (err) {
      return res.status(500).json({ message: `Upload error: ${err.message}` });
    }
    next();
  });
}, async (req: AuthRequest, res) => {
  const { name, slug, price, description } = req.body;
  const farmerId = req.user.id;

  if (!name || !slug || !price || !req.file) {
    return res.status(400).json({ message: "Missing required fields or image" });
  }

  const image = `http://localhost:3000/uploads/${req.file.filename}`;

  try {
    const productRepo = AppDataSource.getRepository(Product);
    
    // Verify unique slug per farmer
    const existing = await productRepo.findOne({ where: { farmerId, slug } });
    if (existing) {
        return res.status(400).json({ message: "Product slug already exists for your account" });
    }

    const newProduct = productRepo.create({
      farmerId,
      name,
      slug,
      image,
      price: Number(price),
      description
    });

    await productRepo.save(newProduct);
    return res.status(201).json({ product: newProduct });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// PUT (Edit) product
router.put("/:id", authenticateToken, (req: AuthRequest, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ message: `Multer error: ${err.message}` });
    } else if (err) {
      return res.status(500).json({ message: `Upload error: ${err.message}` });
    }
    next();
  });
}, async (req: AuthRequest, res) => {
  const productId = Number(req.params.id);
  const farmerId = req.user.id;
  const { name, slug, price, description } = req.body;

  try {
    const productRepo = AppDataSource.getRepository(Product);
    
    const product = await productRepo.findOne({ where: { id: productId, farmerId } });
    if (!product) {
      return res.status(404).json({ message: "Product not found or unauthorized" });
    }

    if (slug && slug !== product.slug) {
      const existing = await productRepo.findOne({ where: { farmerId, slug } });
      if (existing) {
        return res.status(400).json({ message: "Product slug already exists for your account" });
      }
    }

    if (name) product.name = name;
    if (slug) product.slug = slug;
    if (price) product.price = Number(price);
    if (description !== undefined) product.description = description;

    // Handle new uploaded file mapping explicitly overriding the past string 
    if (req.file) {
        product.image = `http://localhost:3000/uploads/${req.file.filename}`;
    }

    await productRepo.save(product);
    return res.status(200).json({ product });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

// DELETE product
router.delete("/:id", authenticateToken, async (req: AuthRequest, res) => {
  const productId = Number(req.params.id);
  const farmerId = req.user.id;

  try {
    const productRepo = AppDataSource.getRepository(Product);
    
    const product = await productRepo.findOne({ where: { id: productId, farmerId } });
    if (!product) {
      return res.status(404).json({ message: "Product not found or unauthorized" });
    }

    await productRepo.remove(product);
    return res.status(200).json({ message: "Product deleted successfully", id: productId });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
});

export default router;
