import { Ref } from 'react'

export interface PokerModalPlayerPostBlindsProps {
  ref?: Ref<{ show: any, hide: any }>
  // tableIndex: number
  table: any
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
}
