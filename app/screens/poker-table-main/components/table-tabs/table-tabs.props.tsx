export interface TableTabsProps {
  state?: any
  descriptors?: any
  navigation?: any
  position?: any
  maximumTabs?: number
  tabAnimationDuration?: number
  handleOpenTable?: (route: any) => void
  handleJoinSimilarTable?: () => void
  onActiveScreenChange?: (activeScreens: number[]) => void
}
