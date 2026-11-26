import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany } from "typeorm";
import { User } from "./User";
import { OrderItem } from "./OrderItem";

export enum OrderStatus {
    PENDING = "pending",
    PLACED = "placed",
    PACKING = "packing",
    DISPATCHED = "dispatched",
    DELIVERED = "delivered",
    CANCELLED = "cancelled"
}

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id!: number;

    @ManyToOne(() => User)
    user!: User;

    @Column({
        type: "varchar",
        default: OrderStatus.PLACED
    })
    status!: OrderStatus;


    @Column("decimal", { precision: 10, scale: 2 })
    totalAmount!: number;

    @Column({ nullable: true })
    address!: string;

    @OneToMany(() => OrderItem, (item: OrderItem) => item.order, { cascade: true })
    items!: OrderItem[];


    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}
