import { Ref } from 'react'
import { PokerTableType } from '@models'

export interface PokerModalStraddleProps {
  ref?: Ref<{ show: any, hide: () => void }>
  table: PokerTableType
}
