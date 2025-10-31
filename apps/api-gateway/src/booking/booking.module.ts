import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Booking, DatabaseModule } from '@app/database';
import { KafkaModule } from '@app/kafka';

import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';

@Module({
  imports: [DatabaseModule, TypeOrmModule.forFeature([Booking]), KafkaModule],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule {}
