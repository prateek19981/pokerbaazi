import { getImage } from '@assets'

export enum SeatType {
  None = 'none',
  Empty = 'empty',
  Reserved = 'reserved',
}

export const SEAT_TYPES = {
  [SeatType.None]: getImage('seat_plus'),
  [SeatType.Empty]: getImage('seat_empty'),
  [SeatType.Reserved]: getImage('seat_reserved')
}

export const ALL_SEAT_TYPES = Object.keys(SEAT_TYPES) as SeatType[]
