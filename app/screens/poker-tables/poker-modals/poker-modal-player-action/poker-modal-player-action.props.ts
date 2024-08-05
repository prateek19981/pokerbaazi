import { Ref } from 'react'
import { PokerTableType } from '@models'
import { SharedComponentsRef } from '../../poker-table-main/import/use-game-shared-components'

export interface PokerModalPlayerActionProps {
  ref?: Ref<{ show: any, hide: any, setData: any }>
  table: PokerTableType
  onRaisePress: () => void
  sharedComponents: SharedComponentsRef
}
