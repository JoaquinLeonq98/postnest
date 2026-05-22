import { Product } from 'src/products/entities/product.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany,  } from 'typeorm';


@Entity()
export class Category  {
    @PrimaryGeneratedColumn()
    id: number;
    
    @Column({type: 'varchar', length: 60})
    name: string;

    @OneToMany(() => Product, (product) => product.category , {cascade: true})
    products: Product[];
}
