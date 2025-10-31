import { ApiProperty } from '@nestjs/swagger';

import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsPositive,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateBookingDto {
  @ApiProperty({
    example: 'restaurant-123',
    description: 'Restaurant identifier',
  })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  restaurantId: string;

  @ApiProperty({
    example: '2025-12-31T19:00:00.000Z',
    description: 'Booking datetime in ISO8601',
  })
  @IsDateString()
  bookingTime: string;

  @ApiProperty({ example: 2, description: 'Number of guests' })
  @IsInt()
  @IsPositive()
  guests: number;
}
