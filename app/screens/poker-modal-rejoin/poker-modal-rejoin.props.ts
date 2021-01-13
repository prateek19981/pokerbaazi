import { Ref } from 'react'

export interface PokerModalRejoinProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  table: any
  state: any
  onCloseModal?: () => void
}
