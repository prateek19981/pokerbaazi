import { PokerTableType } from '@models'
import { PokerTableViewOFC } from '../../../../../models/poker-tables/poker-table-view-ofc'

export interface BlockAllInClubProps {
  table: PokerTableType | PokerTableViewOFC
}

export interface BlockAllInClubRef {
  calculateAndDisplayPowerUpDetails: () => void
  show: () => void
  hide: () => void
}

export interface IPowerUpData {
  header: string
  message: string
  slot?: number
}

export const InitialPowerUpData: IPowerUpData = {
  header: '',
  message: '',
  slot: 4
}

export enum TimeSlots {
  SlotDefault,
  Slot30,
  Slot10,
  Slot5
}

export const TIME_SLOTS = [5, 10, 30]

export const TIME_VARIANCE = 2
