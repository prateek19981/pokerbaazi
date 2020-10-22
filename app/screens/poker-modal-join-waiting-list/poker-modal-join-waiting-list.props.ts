import { Ref } from 'react'

export interface PokerModalJoinWaitingListProps {
  ref?: Ref<{ show: any, hide: any }>
  table: any
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
}
