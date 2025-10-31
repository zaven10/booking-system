import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Status as BookingStatus } from '@app/common';

@Entity('bookings')
@Index(['restaurantId', 'bookingTime'], { unique: false })
export class Booking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100 })
  restaurantId: string;

  @Column({ type: 'timestamptz' })
  bookingTime: Date;

  @Column({ type: 'int' })
  guests: number;

  @Column({ type: 'enum', enum: BookingStatus, default: BookingStatus.CREATED })
  status: BookingStatus;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
