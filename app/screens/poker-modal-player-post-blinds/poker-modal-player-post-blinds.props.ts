import { Ref } from 'react'

export interface PokerModalPlayerPostBlindsProps {
  ref?: Ref<{ show: any, hide: any }>
  tableIndex: number
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
}
