import { Ref } from 'react'
import { PokerTableType } from '@models'

export interface PokerModalRejoinProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  table: PokerTableType
  onCloseModal?: () => void
}
