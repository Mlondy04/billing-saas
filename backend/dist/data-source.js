"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
require("reflect-metadata");
const typeorm_1 = require("typeorm");
const tenant_entity_1 = require("./src/tenants/tenant.entity");
const customer_entity_1 = require("./src/customers/customer.entity");
const subscription_entity_1 = require("./src/subscriptions/subscription.entity");
const plan_entity_1 = require("./src/plans/plan.entity");
const invoice_entity_1 = require("./src/invoices/invoice.entity");
const invoice_item_entity_1 = require("./src/invoices/invoice-item.entity");
exports.AppDataSource = new typeorm_1.DataSource({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'VeganColander#3',
    database: 'billing_saas',
    entities: [tenant_entity_1.Tenant, customer_entity_1.Customer, subscription_entity_1.Subscription, plan_entity_1.Plan, invoice_entity_1.Invoice, invoice_item_entity_1.InvoiceItem],
    synchronize: true,
});
//# sourceMappingURL=data-source.js.map