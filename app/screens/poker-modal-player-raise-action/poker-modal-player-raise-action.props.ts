import { Ref } from 'react'

export interface PokerModalPlayerRaiseActionProps {
  ref?: Ref<{ start: any, setData: any }>
  tableIndex: number
  onCloseModal: () => void
}
