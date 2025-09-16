import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class StripeService {
  private stripe: Stripe;

  constructor(private configService: ConfigService) {
    const secretKey = this.configService.get<string>('STRIPE_SECRET_KEY');
    if (!secretKey) {
      throw new Error('STRIPE_SECRET_KEY is not defined in environment variables');
    }

    this.stripe = new Stripe(secretKey, {
      apiVersion: '2025-08-27.basil',
    });
  }

  /**
   * Create a Stripe Checkout session for subscription
   */
  async createCheckoutSession(planPriceId: string, tenantId: string) {
    return this.stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'subscription',
      line_items: [{ price: planPriceId, quantity: 1 }],
      success_url: 'http://localhost:3000/success?session_id={CHECKOUT_SESSION_ID}',
      cancel_url: 'http://localhost:3000/cancel',
      metadata: { tenantId },
      subscription_data: {
        metadata: { tenantId, priceId: planPriceId },
      },
    });
  }

  /**
   * Wrapper for retrieving invoice from Stripe
   */
  async retrieveInvoice(invoiceId: string): Promise<Stripe.Invoice & { subscription: string }> {
  const invoice = await this.stripe.invoices.retrieve(invoiceId, { expand: ['lines'] });
  return invoice as unknown as Stripe.Invoice & { subscription: string };
}

  /**
   * Construct Stripe webhook event from payload + signature
   */
  async constructWebhookEvent(payload: Buffer, sig: string) {
    const webhookSecret = this.configService.get<string>('STRIPE_WEBHOOK_SECRET');
    if (!webhookSecret) {
      throw new Error('STRIPE_WEBHOOK_SECRET is not defined in environment variables');
    }

    return this.stripe.webhooks.constructEvent(payload, sig, webhookSecret);
  }
}
