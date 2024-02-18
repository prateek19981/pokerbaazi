import { Ref } from 'react'
import { SharedValue } from 'react-native-reanimated'
import { PokerTableViewNew } from '../../../../../models/poker-tables/poker-table-view-new'
import { SharedComponentsRef } from '../../../poker-table-main/import/use-game-shared-components'
import { PlayerPoints } from '../../import/use-game-points'

export interface ShowSplashParams {
  isSplashThePotEnabled: boolean
  splashPotMaxBbCount: number
}

export interface HideSplashParams {
  timestamp: number
}

export interface SplashDropParams {
  isIllusion: boolean
  amount: number
  timestamp: number
  isMegaSplash: boolean
}

export interface BlockSplashThePotProps {
  ref?: Ref<BlockSplashThePotRef>
  table: PokerTableViewNew
  points: PlayerPoints
  blocksNotInitialized: SharedValue<boolean>
  sharedComponents: SharedComponentsRef
}

export interface BlockSplashThePotComponentRef {
  reset: FunctionType
  showSplashAnimation: (params: SplashDropParams, animate: boolean) => void
  showSplashWinnerAnimation: (winnerSeatIds: number[]) => void
}

export interface BlockSplashThePotRef extends BlockSplashThePotComponentRef {
  show: (params: ShowSplashParams) => void
  hide: (params: HideSplashParams) => void
}

