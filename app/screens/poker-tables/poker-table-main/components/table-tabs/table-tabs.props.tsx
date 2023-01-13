import { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs'
import { ForwardedRef } from 'react'

interface TableTabsRef {
  showTabCards: (tableIndex: number, tableTabCards: string[], duration?: number) => void
  toggleTabTimer: (tableIndex: number, showTimer: boolean, time: number) => void
  hideTabCards: (tableIndex: number, duration?: number) => void
  setTabTimer: (tableIndex: number, time: number) => void,
  updateGameId: (tableIndex: number, gameId: number) => void
  updateTotalPotAmount: (tableIndex: number, totalPotAmount: number, hidePot?: boolean) => void
}

export interface TableTabsProps {
  ref: ForwardedRef<TableTabsRef>
  state?: any
  position?: any
  descriptors?: any
  maximumTabs?: number
  tabAnimationDuration?: number
  updateIndex: (index: number) => void
  handleJoinSimilarTable?: () => void
  handleOpenTable?: (route: any) => void
  navigation?: MaterialTopTabNavigationProp<any>
  onActiveScreenChange?: (activeScreens: number[]) => void
  reanimated?: boolean
}
