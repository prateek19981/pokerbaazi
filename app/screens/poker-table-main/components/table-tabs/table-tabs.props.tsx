import { MaterialTopTabNavigationProp } from '@react-navigation/material-top-tabs'

export interface TableTabsProps {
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
