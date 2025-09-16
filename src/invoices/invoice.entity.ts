import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, CreateDateColumn, UpdateDateColumn, JoinColumn } from 'typeorm';
import { Tenant } from '../tenants/tenant.entity';
import { Subscription } from '../subscriptions/subscription.entity';
import { InvoiceItem } from './invoice-item.entity';

@Entity('invoices')
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Tenant, tenant => tenant.id, { eager: true })
  @JoinColumn()
  tenant: Tenant;

  @ManyToOne(() => Subscription, sub => sub.invoices, { eager: true })
  @JoinColumn()
  subscription: Subscription;

  @Column({ unique: true })
  invoiceNumber: string;

  @Column({ type: 'int' })
  amount: number; // in cents (sum of all invoice items)

  @Column({ length: 10, default: 'usd' })
  currency: string;

  @Column({ default: 'pending' })
  status: string; // pending, paid, failed

  @OneToMany(() => InvoiceItem, item => item.invoice, { cascade: true, eager: true })
  items: InvoiceItem[];

  @CreateDateColumn({name: 'created_at'})
  createdAt: Date;

  @UpdateDateColumn({name: 'updated_at'})
  updatedAt: Date;
}
