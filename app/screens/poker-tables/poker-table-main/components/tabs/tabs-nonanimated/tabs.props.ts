import { ForwardedRef } from 'react'
import { Animated } from 'react-native'

export interface TabsRef {
  setTabTimer: (tableIndex: number, time: number) => void,
  insertTab: (duration?: number) => void,
  setGameId: (index: number, gameId: number, isZoom: boolean) => void,
  removeTab: (index: number, duration?: number) => void,
  hideCards: (index: number, duration?: number) => void,
  showCards: (index: number, cards: string[], duration?: number) => void,
  toggleTurnTimer: (index: number, toValue: number, duration?: number) => void,
  toggleJoinSimilarHighlight: (toValue: number, duration?: number) => void,
  updateTotalPotAmount: (tableIndex: number, totalPotAmount: number, hidePot?: boolean) => void
}

export interface TabsProps {
  ref: ForwardedRef<TabsRef>
  maximumTabs? : number
  animationDuration? : number
  openTables? : any
  position? : Animated.Value
  onTabPress? : (index) => void
  onJoinSimilarPress? : () => void
  onActiveScreenChange?: (activeScreens: number[]) => void
  activeIndex?: number
}
