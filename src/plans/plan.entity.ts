import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('plans')
export class Plan {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  name: string;

  @Column({ name: 'price_id', type: 'varchar', nullable: true })
  priceId: string | null; // Stripe Price ID (nullable for free plan)


  @Column({ type: 'int' })
  amount: number; // price in cents

  @Column({ length: 10, default: 'usd' })
  currency: string;

  @Column({ length: 10 })
  interval: string; // e.g., 'month', 'year'

  @Column('text', { array: true, default: '{}' })
  features: string[];

  @Column({ type: 'text', nullable: true })
  description?: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
