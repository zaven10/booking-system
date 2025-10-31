import { ApiProperty } from '@nestjs/swagger';

import { Status } from '../enums/status.enum';

export class BookingDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  restaurantId: string;

  @ApiProperty({ type: String, format: 'date-time' })
  bookingTime: string;

  @ApiProperty()
  guests: number;

  @ApiProperty({ enum: Status })
  status: Status;

  @ApiProperty({ type: String, format: 'date-time' })
  createdAt: string;

  @ApiProperty({ type: String, format: 'date-time' })
  updatedAt: string;
}
