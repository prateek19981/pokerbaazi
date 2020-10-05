export interface TabsProps {
  state?: any
  navigation?: any
  position?: any
  handleOpenTable?: (route: any) => void
  handleJoinSimilarTable?: () => void
  onActiveScreenChange?: (activeScreens: number[]) => void
  gameVariant?: string
}
