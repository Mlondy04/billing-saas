"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeOrmConfig = void 0;
const tenant_entity_1 = require("../tenants/tenant.entity");
const customer_entity_1 = require("../customers/customer.entity");
const subscription_entity_1 = require("../subscriptions/subscription.entity");
const plan_entity_1 = require("../plans/plan.entity");
const invoice_entity_1 = require("../invoices/invoice.entity");
const invoice_item_entity_1 = require("../invoices/invoice-item.entity");
exports.typeOrmConfig = {
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: 'VeganColander#3',
    database: 'billing_saas',
    entities: [tenant_entity_1.Tenant, customer_entity_1.Customer, subscription_entity_1.Subscription, plan_entity_1.Plan, invoice_entity_1.Invoice, invoice_item_entity_1.InvoiceItem],
    synchronize: true,
};
//# sourceMappingURL=ormconfig.js.map