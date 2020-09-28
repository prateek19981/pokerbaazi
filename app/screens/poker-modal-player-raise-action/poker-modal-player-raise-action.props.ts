import { Ref } from 'react'

export interface PokerModalPlayerRaiseActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  tableIndex: number
  onCloseModal: () => void
}
