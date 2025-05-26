import { PokerTableType } from '@models'

export interface SplashConfig {
  amount: number
  visible: boolean
  isCurrentUser: boolean
}

export interface ISplashSharedAmountRef {
  show: (amount: number, isCurrentUser: boolean) => void
  hide: () => void
}

export interface ISplashSharedAmountProps {
  onLottieFinish: (amount: number) => void
  table: PokerTableType
}

export interface SplashAnimationProps {
  amount: number
  onHide: () => void
  isCurrentUser: boolean
  onLottieFinish: (amount: number) => void
  table: PokerTableType
}

export interface SharedSplashItem {
  sharedAmount: number
  seatId: number
  userId: number
}
