import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { Booking } from '@app/database';
import { BookingCreatedEventDto, Status as BookingStatus } from '@app/common';

@Injectable()
export class BookingService {
  private readonly logger = new Logger(BookingService.name);

  constructor(
    @InjectRepository(Booking) private readonly repository: Repository<Booking>,
  ) {}

  async processCreated(event: BookingCreatedEventDto) {
    await this.repository.update(
      { id: event.id },
      { status: BookingStatus.CHECKING_AVAILABILITY },
    );

    const when = new Date(event.bookingTime);

    const conflict = await this.repository.findOne({
      where: {
        restaurantId: event.restaurantId,
        bookingTime: when,
        status: BookingStatus.CONFIRMED,
      },
    });

    const nextStatus = conflict
      ? BookingStatus.REJECTED
      : BookingStatus.CONFIRMED;

    await this.repository.update({ id: event.id }, { status: nextStatus });

    this.logger.log(`Booking ${event.id} => ${nextStatus}`);
  }
}
