import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./User";
import { Product } from "./Product";

@Entity()
export class CartItem {
    @PrimaryGeneratedColumn()
    id!: number;
    
    @Column()
    userId!: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: "userId" })
    user!: User;

    @Column()
    productId!: number;

    @ManyToOne(() => Product)
    @JoinColumn({ name: "productId" })
    product!: Product;

    @Column({ default: 1 })
    quantity!: number;
}
