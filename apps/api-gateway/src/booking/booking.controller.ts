import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiCreatedResponse, ApiOkResponse, ApiTags } from '@nestjs/swagger';

import { BookingDto, CreateBookingDto } from '@app/common';

import { BookingService } from './booking.service';

@ApiTags('bookings')
@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  @ApiCreatedResponse({ type: BookingDto })
  async create(@Body() dto: CreateBookingDto): Promise<BookingDto> {
    const booking = await this.bookingService.create(dto);

    return this.bookingService.toDto(booking);
  }

  @Get(':id')
  @ApiOkResponse({ type: BookingDto })
  async findOne(@Param('id') id: string): Promise<BookingDto> {
    const booking = await this.bookingService.findByIdOrFail(id);

    return this.bookingService.toDto(booking);
  }
}
