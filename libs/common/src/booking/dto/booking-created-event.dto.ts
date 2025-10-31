export interface BookingCreatedEventDto {
  id: string;
  restaurantId: string;
  bookingTime: string;
  guests: number;
}
