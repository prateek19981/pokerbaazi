import { BlocksCommonValues } from '../../import/use-game-blocks'
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'

export interface BlockDetailsProps {
  blocksCommonValues?: BlocksCommonValues,
  table?: PokerTableView
}

export interface BlockDetailsRef {
  setData: (data: ObjectType) => void
}
