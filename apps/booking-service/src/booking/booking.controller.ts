import { Controller, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';

import { TopicEvent, BookingCreatedEventDto } from '@app/common';

import { BookingService } from './booking.service';

@Controller()
export class BookingController {
  private readonly logger = new Logger(BookingController.name);

  constructor(private readonly bookingService: BookingService) {}

  @EventPattern(TopicEvent.BOOKING_CREATED)
  async handleBookingCreated(@Payload() data: BookingCreatedEventDto) {
    this.logger.log(`Received booking created event: ${JSON.stringify(data)}`);

    await this.bookingService.processCreated(data);
  }
}
