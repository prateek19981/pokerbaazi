export interface IAnimationRange {
  All: number[]
  Bomb: number[]
  Smoke: number[]
  Amount: number[]
}

export interface IAnimationDuration {
  Default: number
  Smoke: number
  HideDelay: number
}

export interface IBombPot {
  amount: string
  isBombPot: boolean
  totalHandCount: number
  currentHandNumber: number
  timestamp: number
}

export interface PokerModalBombPotRef {
  show: (params: IBombPot) => void
  reset: () => void
}

export const InitialBombPotData: IBombPot = {
  amount: '',
  isBombPot: false,
  totalHandCount: 0,
  currentHandNumber: 0,
  timestamp: 0
}

export const AnimationRange: IAnimationRange = {
  All: [0, 1, 2],
  Bomb: [1, 0, 0],
  Smoke: [0, 1, 1],
  Amount: [0, 0, 1],
}

export const AnimationDuration: IAnimationDuration = {
  Default: 10,
  Smoke: 300,
  HideDelay: 500
}
