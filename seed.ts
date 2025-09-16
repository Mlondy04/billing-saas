// src/seed.ts
import 'reflect-metadata';
import { AppDataSource } from './data-source'; // your new DataSource
import { Tenant } from './src/tenants/tenant.entity';
import { Customer } from './src/customers/customer.entity';
import { Subscription } from './src/subscriptions/subscription.entity';
import { Plan } from './src/plans/plan.entity';
import { Invoice } from './src/invoices/invoice.entity';
import { InvoiceItem } from './src/invoices/invoice-item.entity';

async function seed() {
  await AppDataSource.initialize();

  const tenantRepo = AppDataSource.getRepository(Tenant);
  const customerRepo = AppDataSource.getRepository(Customer);
  const planRepo = AppDataSource.getRepository(Plan);
  const subRepo = AppDataSource.getRepository(Subscription);
  const invoiceRepo = AppDataSource.getRepository(Invoice);
  const itemRepo = AppDataSource.getRepository(InvoiceItem);

  console.log('🌱 Seeding database...');

  // Create plans
  const plans = planRepo.create([
    {
      name: 'Free',
      priceId: null,
      amount: 0,
      currency: 'usd',
      interval: 'month',
      features: ['Basic support', '1 project'],
      description: 'Free forever plan',
    },
    {
      name: 'Pro',
      priceId: 'price_pro_123',
      amount: 4999,
      currency: 'usd',
      interval: 'month',
      features: ['Priority support', 'Unlimited projects'],
      description: 'Pro monthly plan',
    },
    {
      name: 'Enterprise',
      priceId: 'price_enterprise_123',
      amount: 9999,
      currency: 'usd',
      interval: 'month',
      features: ['Dedicated support', 'Custom integrations'],
      description: 'Enterprise plan with full features',
    },
  ]);
  await planRepo.save(plans);

  // Create tenants + customers
  const tenants: Tenant[] = [];
  const customers: Customer[] = [];

  for (let i = 1; i <= 20; i++) {
    const tenant = tenantRepo.create({
      name: `Tenant ${i}`,
      domain: `tenant${i}.example.com`,
    });
    await tenantRepo.save(tenant);
    tenants.push(tenant);

    for (let j = 1; j <= 2; j++) {
      const customer = customerRepo.create({
        name: `Customer ${i}-${j}`,
        email: `customer${i}${j}@example.com`,
        tenant,
      });
      await customerRepo.save(customer);
      customers.push(customer);
    }
  }

  // Create subscriptions
  const subscriptions: Subscription[] = [];
  for (let i = 0; i < customers.length; i++) {
    const customer = customers[i];
    const tenant = customer.tenant;
    const plan = plans[i % plans.length]; // rotate plans

    const sub = subRepo.create({
      tenant,
      customer,
      plan,
      status: 'active',
      stripeSubscriptionId: `sub_${i}`,
      currentPeriodEnd: Math.floor(Date.now() / 1000) + 30 * 24 * 3600,
    });
    await subRepo.save(sub);
    subscriptions.push(sub);
  }

  // Create invoices + invoice items
  for (let i = 0; i < subscriptions.length; i++) {
    const sub = subscriptions[i];

    const invoice = invoiceRepo.create({
      subscription: sub,
      tenant: sub.tenant,
      invoiceNumber: `INV-${i + 1}`,
      amount: sub.plan.amount,
      currency: sub.plan.currency,
      status: 'paid',
    });
    await invoiceRepo.save(invoice);

    const item = itemRepo.create({
      invoice,
      description: `${sub.plan.name} Plan`,
      amount: sub.plan.amount,
      currency: sub.plan.currency,
      quantity: 1,
    });
    await itemRepo.save(item);
  }

  console.log('✅ Seeding complete');
  await AppDataSource.destroy();
}

seed().catch((err) => {
  console.error('Seeding error:', err);
});
