import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Category } from '../../categories/entities/category.entity';

@Entity('items')
export class Item {
  @PrimaryGeneratedColumn()
  id!: number;
  
  @Column()
  name!: string;

  @Column({ nullable: true })
  description!: string;

  @ManyToOne(() => Category, (category) => category.items, { onDelete: 'SET NULL', nullable: true })
  category!: Category | null;

  @Column()
  unit!: string; 

  @Column('int')
  stock!: number;

  @Column('int')
  minStock!: number;

  @Column('int')
  sellPrice!: number;

  @Column('int')
  buyPrice!: number;

  @Column()
  weight!: string; 

  @Column()
  storageLocation!: string; 

  @Column({ type: 'text', nullable: true })
  photo!: string;

  @CreateDateColumn()
  createdDate!: Date;
}
