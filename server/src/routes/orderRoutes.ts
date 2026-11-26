import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Order, OrderStatus } from "../entity/Order";
import { OrderItem } from "../entity/OrderItem";
import { CartItem } from "../entity/CartItem";
import { authenticateToken, AuthRequest } from "../middleware/auth";

const router = Router();

// PLACE order from cart
router.post("/place", authenticateToken, async (req: AuthRequest, res) => {
    const userId = req.user.id;
    const { address } = req.body;

    const queryRunner = AppDataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
        const cartRepo = queryRunner.manager.getRepository(CartItem);
        const orderRepo = queryRunner.manager.getRepository(Order);
        const userRepo = queryRunner.manager.getRepository("User");

        const cartItems = await cartRepo.find({
            where: { userId },
            relations: ["product"]
        });

        if (cartItems.length === 0) {
            return res.status(400).json({ message: "Cart is empty" });
        }

        const user = await userRepo.findOneBy({ id: userId });
        if (!user) return res.status(404).json({ message: "User not found" });

        let totalAmount = 0;
        const orderItems: OrderItem[] = [];

        for (const cartItem of cartItems) {
            const orderItem = new OrderItem();
            orderItem.product = cartItem.product;
            orderItem.quantity = cartItem.quantity;
            orderItem.priceAtPurchase = cartItem.product.price;
            orderItems.push(orderItem);
            totalAmount += Number(cartItem.product.price) * cartItem.quantity;
        }

        const order = new Order();
        order.user = user as any;
        order.status = OrderStatus.PLACED;
        order.totalAmount = totalAmount;
        order.address = address || "Local Address";
        order.items = orderItems;

        await orderRepo.save(order);

        // Clear cart
        await cartRepo.delete({ userId });

        await queryRunner.commitTransaction();
        return res.status(201).json({ message: "Order placed successfully", order });

    } catch (err) {
        await queryRunner.rollbackTransaction();
        console.error(err);
        return res.status(500).json({ message: "Failed to place order" });
    } finally {
        await queryRunner.release();
    }
});

// GET customer orders
router.get("/customer", authenticateToken, async (req: AuthRequest, res) => {
    try {
        const orderRepo = AppDataSource.getRepository(Order);
        const userId = req.user.id;

        const orders = await orderRepo.find({
            where: { user: { id: userId } },
            relations: ["items", "items.product", "items.product.farmer"],
            order: { createdAt: "DESC" }
        });

        return res.status(200).json({ orders });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
});

// GET farmer orders
router.get("/farmer", authenticateToken, async (req: AuthRequest, res) => {
    try {
        const farmerId = req.user.id;
        const orderRepo = AppDataSource.getRepository(Order);

        // Find orders that contain products from this farmer
        const orders = await orderRepo.createQueryBuilder("order")
            .leftJoinAndSelect("order.items", "item")
            .leftJoinAndSelect("item.product", "product")
            .leftJoinAndSelect("order.user", "customer")
            .where("product.farmerId = :farmerId", { farmerId })
            .orderBy("order.createdAt", "DESC")
            .getMany();

        return res.status(200).json({ orders });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
});

// UPDATE order status (Farmer only)
router.put("/status/:id", authenticateToken, async (req: AuthRequest, res) => {
    const { status } = req.body;
    const orderId = Number(req.params.id);

    if (!Object.values(OrderStatus).includes(status)) {
        return res.status(400).json({ message: "Invalid status" });
    }

    try {
        const orderRepo = AppDataSource.getRepository(Order);
        const order = await orderRepo.findOneBy({ id: orderId });

        if (!order) {
            return res.status(404).json({ message: "Order not found" });
        }

        order.status = status;
        await orderRepo.save(order);

        // Fetch again with RELATIONS to avoid frontend data loss
        const updatedOrder = await orderRepo.findOne({
            where: { id: orderId },
            relations: ["items", "items.product", "user"]
        });

        return res.status(200).json({ message: "Status updated", order: updatedOrder });

    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server error" });
    }
});

export default router;
