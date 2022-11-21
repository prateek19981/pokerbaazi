import { PokerTableViewTutorial } from "app/models/poker-tables/poker-table-view-tutorial"
export interface ModalHandStrengthMeterProps {
  modals: any,
  table: PokerTableViewTutorial
}

export interface ModalHandStrengthMeterRef {
  show: (handStrength: string, seatId: number) => void
  hide: () => void
}
