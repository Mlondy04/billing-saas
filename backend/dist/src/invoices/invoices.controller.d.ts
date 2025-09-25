import { InvoicesService } from './invoices.service';
export declare class InvoicesController {
    private readonly invoicesService;
    constructor(invoicesService: InvoicesService);
    createInvoice(tenantId: string, subscriptionId: string, body: {
        items: {
            description: string;
            amount: number;
            quantity?: number;
        }[];
    }): Promise<import("./invoice.entity").Invoice>;
    markAsPaid(invoiceId: string): Promise<import("./invoice.entity").Invoice | null>;
    markAsFailed(invoiceId: string): Promise<import("./invoice.entity").Invoice | null>;
    getInvoices(tenantId: string): Promise<import("./invoice.entity").Invoice[]>;
}
