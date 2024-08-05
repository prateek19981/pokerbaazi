import { Ref } from 'react'
import { PokerTableType } from '@models'

export interface PokerModalJoinWaitingListProps {
  ref?: Ref<{ show: any, hide: any }>
  buyInRef?: any
  table: PokerTableType
  onCloseModal?: () => void
  onStateChange?: (state: boolean) => void
  handleJoinSimilarTable?: FunctionType
}
