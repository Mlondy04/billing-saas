import { Repository } from 'typeorm';
import { Invoice } from './invoice.entity';
import { InvoiceItem } from './invoice-item.entity';
import { Tenant } from '../tenants/tenant.entity';
import { Subscription } from '../subscriptions/subscription.entity';
export declare class InvoicesService {
    private readonly invoiceRepo;
    private readonly invoiceItemRepo;
    private readonly tenantRepo;
    private readonly subscriptionRepo;
    constructor(invoiceRepo: Repository<Invoice>, invoiceItemRepo: Repository<InvoiceItem>, tenantRepo: Repository<Tenant>, subscriptionRepo: Repository<Subscription>);
    createInvoice(tenantId: string, subscriptionId: string, items: {
        description: string;
        amount: number;
        quantity?: number;
    }[]): Promise<Invoice>;
    markAsPaid(invoiceId: string): Promise<Invoice | null>;
    markAsFailed(invoiceId: string): Promise<Invoice | null>;
    getInvoicesForTenant(tenantId: string): Promise<Invoice[]>;
}
