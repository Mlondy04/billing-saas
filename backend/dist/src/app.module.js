"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const tenant_entity_1 = require("./tenants/tenant.entity");
const subscriptions_module_1 = require("./subscriptions/subscriptions.module");
const plans_module_1 = require("./plans/plans.module");
const tenants_module_1 = require("./tenants/tenants.module");
const stripe_module_1 = require("./stripe/stripe.module");
const plan_entity_1 = require("./plans/plan.entity");
const subscription_entity_1 = require("./subscriptions/subscription.entity");
const invoices_module_1 = require("./invoices/invoices.module");
const invoice_entity_1 = require("./invoices/invoice.entity");
const invoice_item_entity_1 = require("./invoices/invoice-item.entity");
const customers_module_1 = require("./customers/customers.module");
const customer_entity_1 = require("./customers/customer.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            typeorm_1.TypeOrmModule.forRoot({
                type: 'postgres',
                host: 'localhost',
                port: 5432,
                username: 'postgres',
                password: 'VeganColander#3',
                database: 'billing_saas',
                entities: [tenant_entity_1.Tenant, plan_entity_1.Plan, subscription_entity_1.Subscription, invoice_entity_1.Invoice, invoice_item_entity_1.InvoiceItem, customer_entity_1.Customer],
                synchronize: true,
            }),
            auth_module_1.AuthModule,
            subscriptions_module_1.SubscriptionsModule,
            plans_module_1.PlansModule,
            tenants_module_1.TenantsModule,
            stripe_module_1.StripeModule,
            invoices_module_1.InvoicesModule,
            customers_module_1.CustomersModule
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map