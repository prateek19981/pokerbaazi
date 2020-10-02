import { Ref } from 'react'

export interface PokerModalPlayerActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  // tableIndex: number
  table: any
  onRaisePress: () => void
}
