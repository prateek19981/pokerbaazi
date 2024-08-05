import { Ref } from 'react'
import { PokerTableType } from '@models'

export interface PokerModalPlayerRaiseActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any, isRaiseActionVisible?: any }>
  table: PokerTableType
  onCloseModal: () => void
}
