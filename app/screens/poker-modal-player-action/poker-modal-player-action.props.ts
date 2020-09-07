export interface ModalTablePlayerActionProps {
  tableIndex: number
  visible: boolean
  callAmount: number
  check: boolean
  fold: boolean
  raised: boolean
  duration: number
  onRaisePress: () => void
  onCloseModal: () => void
}
