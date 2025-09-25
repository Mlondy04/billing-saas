import { Invoice } from '../invoices/invoice.entity';
export declare class InvoiceItem {
    id: string;
    invoice: Invoice;
    description: string;
    amount: number;
    currency: string;
    quantity: number;
}
