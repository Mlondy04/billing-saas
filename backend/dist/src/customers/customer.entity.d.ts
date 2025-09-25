import { Tenant } from '../tenants/tenant.entity';
import { Subscription } from '../subscriptions/subscription.entity';
export declare class Customer {
    id: string;
    name: string;
    email: string;
    passwordHash: string;
    tenant: Tenant;
    subscriptions: Subscription[];
    createdAt: Date;
    updatedAt: Date;
}
