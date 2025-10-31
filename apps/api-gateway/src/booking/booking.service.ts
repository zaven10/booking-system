import { ClientKafka } from '@nestjs/microservices';
import { Inject, Logger } from '@nestjs/common';
import { Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { lastValueFrom } from 'rxjs';

import { Booking } from '@app/database';
import {
  Status as BookingStatus,
  TopicEvent,
  CreateBookingDto,
  BookingCreatedEventDto,
} from '@app/common';

@Injectable()
export class BookingService implements OnModuleInit {
  private readonly logger = new Logger(BookingService.name);

  constructor(
    @InjectRepository(Booking) private readonly repository: Repository<Booking>,
    @Inject('KAFKA_CLIENT') private readonly kafka: ClientKafka,
  ) {}

  async onModuleInit() {
    await this.kafka.connect();
  }

  async create(dto: CreateBookingDto): Promise<Booking> {
    const entity = this.repository.create({
      restaurantId: dto.restaurantId,
      bookingTime: new Date(dto.bookingTime),
      guests: dto.guests,
      status: BookingStatus.CREATED,
    });

    const saved = await this.repository.save(entity);

    const event: BookingCreatedEventDto = {
      id: saved.id,
      restaurantId: saved.restaurantId,
      bookingTime: saved.bookingTime.toISOString(),
      guests: saved.guests,
    };

    lastValueFrom(this.kafka.emit(TopicEvent.BOOKING_CREATED, event)).catch(
      (err) => {
        this.logger.error('Failed to emit booking created event', err);
      },
    );

    return saved;
  }

  async findByIdOrFail(id: string): Promise<Booking> {
    const found = await this.repository.findOne({ where: { id } });

    if (!found) {
      throw new NotFoundException(`Booking ${id} not found`);
    }

    return found;
  }

  toDto(entity: Booking) {
    return {
      id: entity.id,
      restaurantId: entity.restaurantId,
      bookingTime: entity.bookingTime.toISOString(),
      guests: entity.guests,
      status: entity.status,
      createdAt: entity.createdAt.toISOString(),
      updatedAt: entity.updatedAt.toISOString(),
    };
  }
}
