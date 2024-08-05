import { PokerTableType } from '@models'
import { Ref } from 'react'

export interface PokerModalPlayerTutorialRaiseActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any, isRaiseActionVisible?: any }>
  table: PokerTableType
  onCloseModal: () => void
}
