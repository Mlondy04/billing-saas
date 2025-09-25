import {
  Controller,
  Post,
  Body,
  Req,
  Res,
  Headers,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { StripeService } from './stripe.service';
import type { Request, Response } from 'express';

@Controller('stripe')
export class StripeController {
  constructor(private readonly stripeService: StripeService) {}

  // Endpoint to create a checkout session
  @Post('checkout-session')
  async createCheckoutSession(
    @Body('planPriceId') planPriceId: string,
    @Body('tenantId') tenantId: string,
  ) {
    return this.stripeService.createCheckoutSession(planPriceId, tenantId);
  }

  // Stripe webhook handler
  @Post('webhook')
  @HttpCode(HttpStatus.OK) // Stripe requires a 200 OK response
  async handleWebhook(
    @Req() req: Request,
    @Res() res: Response,
    @Headers('stripe-signature') sig: string,
  ) {
    try {
      const event = await this.stripeService.constructWebhookEvent(
        req['rawBody'], // raw body, must be configured in main.ts middleware
        sig,
      );

      // 🔥 Handle Stripe event types here
      switch (event.type) {
        case 'checkout.session.completed':
          const session = event.data.object;
          console.log('Checkout session completed:', session);
          // TODO: Activate subscription in your DB
          break;

        case 'invoice.paid':
          console.log('Invoice paid:', event.data.object);
          break;

        case 'customer.subscription.deleted':
          console.log('Subscription cancelled:', event.data.object);
          break;

        default:
          console.log(`Unhandled event type: ${event.type}`);
      }

      return res.json({ received: true });
    } catch (err) {
      console.error('Webhook error:', err.message);
      return res.status(400).send(`Webhook Error: ${err.message}`);
    }
  }
}
