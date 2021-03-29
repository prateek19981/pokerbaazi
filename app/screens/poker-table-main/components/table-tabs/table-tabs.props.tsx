import { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs'
import { ForwardedRef } from 'react'

interface TableTabsRef {
  showTabCards: (tableIndex: number, tableTabCards: string[]) => void
  hideTabCards: (tableIndex: number) => void
  toggleTabTimer: (tableIndex: number, showTimer: boolean, time: number) => void
  setTabTimer: (tableIndex: number, time: number) => void,
  setHighlight: (index: number, duration?: number) => void
}

export interface TableTabsProps {
  ref: ForwardedRef<TableTabsRef>
  state?: any
  descriptors?: any
  navigation?: MaterialTopTabNavigationProp<any>
  position?: any
  maximumTabs?: number
  tabAnimationDuration?: number
  handleOpenTable?: (route: any) => void
  handleJoinSimilarTable?: () => void
  onActiveScreenChange?: (activeScreens: number[]) => void
}
