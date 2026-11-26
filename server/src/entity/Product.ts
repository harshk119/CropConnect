import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./User";

@Entity()
export class Product {
    @PrimaryGeneratedColumn()
    id!: number;
    
    @Column()
    farmerId!: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: "farmerId" })
    farmer!: User;
    
    @Column()
    name!: string;

    @Column()
    slug!: string;

    @Column()
    image!: string;

    @Column("decimal")
    price!: number;

    @Column({ nullable: true })
    description?: string;
}
