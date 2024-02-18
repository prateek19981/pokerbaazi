import { Ref } from 'react'
import { PlayerPoints } from '../../import/use-game-points'

export interface ShowAlreadyDroppedSplashParams {
  splashPotAmount: number
}

export interface ShowSplashParams {
  isSplashThePotEnabled: boolean
  splashPotMaxBbCount: number
  splashDropAmount: number
  isMegaSplash: boolean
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
  points: PlayerPoints
}

export interface BlockSplashThePotRef {
  show: (params: ShowSplashParams) => void
}
