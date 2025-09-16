import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Tenant } from '../tenants/tenant.entity';
import { Plan } from '../plans/plan.entity';
import { Invoice } from '../invoices/invoice.entity';
import { Customer } from '../customers/customer.entity';

@Entity('subscriptions')
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Tenant, (tenant) => tenant.subscriptions, { eager: true })
  @JoinColumn()
  tenant: Tenant;

  @ManyToOne(() => Customer, (customer) => customer.subscriptions, {
    eager: true,
    nullable: false,
  })
  @JoinColumn()
  customer: Customer;

  @ManyToOne(() => Plan, { eager: true })
  @JoinColumn()
  plan: Plan;

  @Column()
  status: string; // active, canceled, past_due

  @Column({ nullable: true })
  stripeSubscriptionId: string;

  @Column({ type: 'bigint', nullable: true })
  currentPeriodEnd: number; // Unix timestamp

  @OneToMany(() => Invoice, (invoice) => invoice.subscription)
  invoices: Invoice[];
}
