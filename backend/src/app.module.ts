import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { User } from './users/user.entity';
import { Tenant } from './tenants/tenant.entity';
import { SubscriptionsModule } from './subscriptions/subscriptions.module';
import { PlansModule } from './plans/plans.module';
import { TenantsModule } from './tenants/tenants.module';
//import { UsersModule } from './users/users.module';
import { StripeModule } from './stripe/stripe.module';
import { Plan } from './plans/plan.entity';
import { Subscription } from './subscriptions/subscription.entity';
import { InvoicesModule } from './invoices/invoices.module';
import { Invoice } from './invoices/invoice.entity';
import { InvoiceItem } from './invoices/invoice-item.entity';
import { CustomersModule } from './customers/customers.module';
import { Customer } from './customers/customer.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'VeganColander#3',
      database: 'billing_saas',
      entities: [Tenant, Plan, Subscription, Invoice, InvoiceItem, Customer],
      synchronize: true, // ⚠️ only for dev
    }),
    AuthModule,
    SubscriptionsModule,
    PlansModule,
    TenantsModule,
    //UsersModule,
    StripeModule,
    InvoicesModule,
    CustomersModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
