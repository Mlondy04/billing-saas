import Stripe from 'stripe';
import { ConfigService } from '@nestjs/config';
export declare class StripeService {
    private configService;
    private stripe;
    constructor(configService: ConfigService);
    createCheckoutSession(planPriceId: string, tenantId: string): Promise<Stripe.Response<Stripe.Checkout.Session>>;
    retrieveInvoice(invoiceId: string): Promise<Stripe.Invoice & {
        subscription: string;
    }>;
    constructWebhookEvent(payload: Buffer, sig: string): Promise<Stripe.Event>;
}
