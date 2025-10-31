import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { DatabaseModule, Booking as BookingEntity } from '@app/database';

import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';

@Module({
  imports: [DatabaseModule, TypeOrmModule.forFeature([BookingEntity])],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule {}
