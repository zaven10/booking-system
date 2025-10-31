import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';

import { BookingServiceModule } from './booking-service.module';

async function bootstrap() {
  const app = await NestFactory.create(BookingServiceModule);

  const config = app.get(ConfigService);
  const broker = config.get<string>('KAFKA_BROKER');
  const clientId = config.get<string>('KAFKA_CLIENT_ID') || 'booking-service';

  const groupId =
    config.get<string>('KAFKA_GROUP_BOOKING') || 'booking-service';

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        clientId,
        brokers: [broker],
      },
      consumer: {
        groupId,
      },
    },
  });

  await app.startAllMicroservices();

  await app.listen(process.env.port ?? 3001);
}

bootstrap();
