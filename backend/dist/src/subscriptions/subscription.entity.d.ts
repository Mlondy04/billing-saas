import { Tenant } from '../tenants/tenant.entity';
import { Plan } from '../plans/plan.entity';
import { Invoice } from '../invoices/invoice.entity';
import { Customer } from '../customers/customer.entity';
export declare class Subscription {
    id: string;
    tenant: Tenant;
    customer: Customer;
    plan: Plan;
    status: string;
    stripeSubscriptionId: string;
    currentPeriodEnd: number;
    invoices: Invoice[];
}
