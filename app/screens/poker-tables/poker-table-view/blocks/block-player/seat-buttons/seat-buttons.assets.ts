import { CustomImageSource } from '@components'
import { getImage } from '@assets'

export enum SeatType {
  None = 'none',
  Empty = 'empty',
  Reserved = 'reserved',
}

export const convertSeatTypeToNumber = (type: SeatType): number | undefined => {
  switch (type) {
    case SeatType.None: return 1
    case SeatType.Empty: return 2
    case SeatType.Reserved: return 3
    default: return undefined
  }
}

export const getSeatTypeImage = (type: number): CustomImageSource | null => {
  switch (type) {
    case 1: return getImage('seat_plus')
    case 2: return getImage('seat_empty')
    case 3: return getImage('seat_reserved')
    default: return null
  }
}
