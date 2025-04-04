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
}

export interface SplashAnimationProps {
  amount: number
  onHide: () => void
  isCurrentUser: boolean
  onLottieFinish: (amount: number) => void
}

export interface SharedSplashItem {
  sharedAmount: number
  seatId: number
  userId: number
}
