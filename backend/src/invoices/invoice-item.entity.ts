import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { Invoice } from '../invoices/invoice.entity';

@Entity('invoice_items')
export class InvoiceItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Invoice, invoice => invoice.items, { onDelete: 'CASCADE' })
  @JoinColumn()
  invoice: Invoice;

  @Column()
  description: string; // e.g., "Pro Plan (Monthly)", "Extra Storage"

  @Column({ type: 'int' })
  amount: number; // in cents

  @Column({ length: 10, default: 'usd' })
  currency: string;

  @Column({ type: 'int', default: 1 })
  quantity: number;
}

