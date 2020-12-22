export interface BlockWinningHandProps { }

export interface BlockWinningHandRef {
  show: (winningHand: string, isRITCardsOpen: boolean) => void
  hide: () => void
}
