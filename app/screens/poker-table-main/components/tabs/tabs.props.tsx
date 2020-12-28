import { ForwardedRef } from 'react'

export interface TabsProps {
  ref: ForwardedRef<any>
  maximumTabs? : number
  animationDuration? : number
  openTables? : any
  position? : number
  onTabPress? : (index) => void
  onJoinSimilarPress? : () => void
  onActiveScreenChange? : (activeScreens: number[]) => void
}
