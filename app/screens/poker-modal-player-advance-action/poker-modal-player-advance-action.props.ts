import { Ref } from 'react'

export interface PokerModalPlayerAdvanceActionProps {
  ref: Ref<{ show: (arg1) => void, hide: () => void }>
  tableIndex: number
  table: any
  onCloseModal: () => void
}
