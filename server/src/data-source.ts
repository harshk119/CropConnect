import "reflect-metadata";
import { DataSource } from "typeorm";
import { User } from "./entity/User";
import { Product } from "./entity/Product";
import { CartItem } from "./entity/CartItem";
import { Order } from "./entity/Order";
import { OrderItem } from "./entity/OrderItem";

export const AppDataSource = new DataSource({
    type: "sqlite",
    database: "database/database.sqlite",
    logging: true,
    entities: [User, Product, CartItem, Order, OrderItem],
    synchronize: true,   // auto-create tables (disable in production)
});