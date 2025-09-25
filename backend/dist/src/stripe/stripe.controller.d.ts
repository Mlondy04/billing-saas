import { StripeService } from './stripe.service';
import type { Request, Response } from 'express';
export declare class StripeController {
    private readonly stripeService;
    constructor(stripeService: StripeService);
    createCheckoutSession(planPriceId: string, tenantId: string): Promise<import("stripe").Stripe.Response<import("stripe").Stripe.Checkout.Session>>;
    handleWebhook(req: Request, res: Response, sig: string): Promise<Response<any, Record<string, any>>>;
}
