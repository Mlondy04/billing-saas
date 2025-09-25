import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import * as bodyParser from 'body-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    // disable Nest's default body parser, we'll handle raw manually for Stripe
    bodyParser: true,
  });

  // ✅ Apply raw body parser ONLY for Stripe webhook
  app.use(
    '/subscriptions/webhook',
    bodyParser.raw({ type: 'application/json' }),
  );

  // ✅ Apply validation globally
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
