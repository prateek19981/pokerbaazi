import { Ref } from 'react'

export interface PokerModalPlayerAdvanceActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  // tableIndex: number
  table: any
  onCloseModal: () => void
}
