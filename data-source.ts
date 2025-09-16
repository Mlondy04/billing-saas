// src/config/data-source.ts
import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Tenant } from './src/tenants/tenant.entity';
import { Customer } from './src/customers/customer.entity';
import { Subscription } from './src/subscriptions/subscription.entity';
import { Plan } from './src/plans/plan.entity';
import { Invoice } from './src/invoices/invoice.entity';
import { InvoiceItem } from './src/invoices/invoice-item.entity';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: 'localhost',
  port: 5432,
  username: 'postgres',
  password: 'VeganColander#3',
  database: 'billing_saas',
  entities: [Tenant, Customer, Subscription, Plan, Invoice, InvoiceItem],
  synchronize: true, // only for dev
});
