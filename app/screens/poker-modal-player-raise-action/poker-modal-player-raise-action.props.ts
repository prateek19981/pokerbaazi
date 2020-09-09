export interface PokerModalPlayerRaiseActionProps {
  tableIndex: number
  visible: boolean
  maxValue: number
  minValue: number
  duration: number
  onCloseModal: () => void
  onRaisePress: () => void
  tableSettingsData: { preFlop, postFlop }
}
