export interface PokerModalPlayerRaiseActionProps {
  tableId: string
  visible: boolean
  maxValue: number
  minValue: number
  duration: number
  onCloseModal: () => void
  onRaisePress: () => void
}
