import { ConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';

import { BookingModule } from './booking/booking.module';
import { HealthModule } from '@app/health';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    BookingModule,
    HealthModule,
  ],
})
export class BookingServiceModule {}
