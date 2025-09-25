import { Repository } from 'typeorm';
import Stripe from 'stripe';
import { Subscription } from './subscription.entity';
import { Plan } from '../plans/plan.entity';
import { Tenant } from '../tenants/tenant.entity';
import { Invoice } from 'src/invoices/invoice.entity';
import { InvoiceItem } from 'src/invoices/invoice-item.entity';
import { StripeService } from '../stripe/stripe.service';
export declare class SubscriptionsService {
    private subsRepo;
    private planRepo;
    private tenantRepo;
    private stripeService;
    private invoiceRepo;
    private invoiceItemRepo;
    constructor(subsRepo: Repository<Subscription>, planRepo: Repository<Plan>, tenantRepo: Repository<Tenant>, stripeService: StripeService, invoiceRepo: Repository<Invoice>, invoiceItemRepo: Repository<InvoiceItem>);
    private readonly logger;
    createCheckout(planId: string, tenantId: string): Promise<{
        url: string | null;
    }>;
    getStatus(tenantId: string): Promise<Subscription | {
        status: string;
    }>;
    handleWebhook(event: Stripe.Event): Promise<void>;
    private handleInvoicePaid;
}
