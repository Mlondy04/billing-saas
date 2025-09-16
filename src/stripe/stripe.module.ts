import { Module } from '@nestjs/common';
import { StripeService } from './stripe.service';
import { StripeController } from './stripe.controller';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule], // so StripeService can access env vars
  controllers: [StripeController],
  providers: [StripeService],
  exports: [StripeService], // export if other modules need it
})
export class StripeModule {}
