import { images } from '@utils'

export enum SeatType {
  None = 'none',
  Empty = 'empty',
  Reserved = 'reserved',
}

export const SEAT_TYPES = {
  [SeatType.None]: images['image_seat_plus'],
  [SeatType.Empty]: images['image_seat_empty'],
  [SeatType.Reserved]: images['image_seat_reserved'],
}

export const ALL_SEAT_TYPES = Object.keys(SEAT_TYPES) as SeatType[]
