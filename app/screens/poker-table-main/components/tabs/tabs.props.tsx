import { ForwardedRef } from 'react'

export interface TabsRef {
  setTabTimer: (tableIndex: number, time: number) => void,
  insertButton: (duration?: number) => void,
  setGameId: (index: number, gameId: number) => void,
  removeButton: (index: number, duration?: number) => void,
  setHighlight: (index: number, duration?: number) => void,
  hideCards: (index: number, duration?: number) => void,
  showCards: (index: number, cards: string[], duration?: number) => void,
  toggleTurnTimer: (index: number, toValue: number, duration?: number) => void,
  toggleJoinSimilarHighlight: (toValue: number, duration?: number) => void,
}

export interface TabsProps {
  ref: ForwardedRef<TabsRef>
  maximumTabs? : number
  animationDuration? : number
  openTables? : any
  position? : number
  onTabPress? : (index) => void
  onJoinSimilarPress? : () => void
  onActiveScreenChange? : (activeScreens: number[]) => void
}
