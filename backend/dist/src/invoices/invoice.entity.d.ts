import { Tenant } from '../tenants/tenant.entity';
import { Subscription } from '../subscriptions/subscription.entity';
import { InvoiceItem } from './invoice-item.entity';
export declare class Invoice {
    id: string;
    tenant: Tenant;
    subscription: Subscription;
    invoiceNumber: string;
    amount: number;
    currency: string;
    status: string;
    items: InvoiceItem[];
    createdAt: Date;
    updatedAt: Date;
}
