import { ReactElement } from 'react'
import { StyleProp } from "react-native"

export interface ListItemProps {
  styles: StyleProp<any>
  index: number
  username: string
  rank: number
  points: number
  prize: string
  isPodium: boolean
  isCurrentUser: boolean
  showEmptyComponentInList: boolean
  onPress: FunctionType
  stakesGroup: string
  topUsers: any
}

export interface UserListProps {
  floatView: boolean
  setFloatView: (value: boolean) => void
  gameType: string
  promotionType: string
  isActive: boolean
  leaderBoardFinished: boolean
  startingIn: string
  leaderboardTypeDetails: any
  selectedCashPromotion: any
  onScrollToIndexFailed?: (info: any) => void
  stakesGroup: string
  renderInfoIcon?: () => ReactElement
}
