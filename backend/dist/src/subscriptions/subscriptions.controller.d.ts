import { SubscriptionsService } from './subscriptions.service';
import { StripeService } from '../stripe/stripe.service';
import express from 'express';
export declare class SubscriptionsController {
    private subsService;
    private stripeService;
    constructor(subsService: SubscriptionsService, stripeService: StripeService);
    createCheckout(planId: string, req: any): Promise<{
        url: string | null;
    }>;
    getStatus(req: any): Promise<import("./subscription.entity").Subscription | {
        status: string;
    }>;
    handleWebhook(req: express.Request, sig: string): Promise<void>;
}
