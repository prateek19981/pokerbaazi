import { Ref } from 'react'

export interface PokerModalPlayerRaiseActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  table: any
  state: any
  onCloseModal: () => void
}
