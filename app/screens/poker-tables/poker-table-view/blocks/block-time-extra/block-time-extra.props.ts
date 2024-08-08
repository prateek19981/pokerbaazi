import { Ref } from "react"
import { DURATION_TYPE } from "../../poker-table-view.config"
import { SharedValue } from "react-native-reanimated"
import { PokerTableView } from '../../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../../models/poker-tables/poker-table-view-new'

export interface BlockTimeExtraRef {
  showPreflopTimer: (animate: boolean) => Promise<void>
  setPreflopTimer: (time: number) => Promise<void>
  hidePreflopTimer: (animate: boolean) => Promise<void>
  show: (animate: boolean, time: number) => Promise<void>
  hide: (animate: boolean) => Promise<void>
  tick: (time: number, preflopTime: number) => void
}

export interface BlockTimeExtraProps {
  duration: DURATION_TYPE
  ref?: Ref<BlockTimeExtraRef>,
  blocksNotInitialized: SharedValue<boolean>,
  table?: PokerTableView | PokerTableViewNew,
}
