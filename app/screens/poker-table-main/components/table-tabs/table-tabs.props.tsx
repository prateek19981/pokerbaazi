export interface TableTabsProps {
  navigation?: any
  position?: any
  maximumTabs?: number
  tabAnimationDuration?: number
  handleOpenTable?: (route: any) => void
  handleJoinSimilarTable?: () => void
  onActiveScreenChange?: (activeScreens: number[]) => void
}
