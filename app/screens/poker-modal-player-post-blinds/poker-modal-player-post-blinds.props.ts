import { Ref } from 'react'

export interface PokerModalPlayerPostBlindsProps {
  ref?: Ref<{ show: any, hide: any }>
  table: any
  state: any
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
}
