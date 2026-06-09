import { Column, Entity, OneToMany, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Item } from '../../items/entities/item.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;  

  @Column({ unique: true })
  name!: string;

  @Column({ nullable: true })
  description!: string;

  @CreateDateColumn()
  createdDate!: Date;

  @UpdateDateColumn()
  updatedDate!: Date;
  
  @OneToMany(() => Item, (item) => item.category)
  items!: Item[];
}
