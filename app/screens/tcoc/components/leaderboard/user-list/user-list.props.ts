import { StyleProp } from 'react-native'

export interface ListItemProps {
  userId: number
  styles: StyleProp<any>
  username: string
  rank: number
  points: number
  prize: string
  isCurrentUser: boolean
  location: string
  rankJump: number
  scoreJump: number
  setIsTiedInfoModalOpen: FunctionType
  onPressHandler: FunctionType
}

export interface UserListProps {
  calledFromPoyHomeScreen?: boolean
  isModal?: boolean
  floatView: boolean
  setFloatView: (value: boolean) => void
  setIsInfoModalOpen: FunctionType
  setIsTiedInfoModalOpen: FunctionType
  currentRouteName: string
}

export interface PoyLeaderboardUserData {
  userId: number
  rank: number
  img: number
  activeAvatar: string
  avatarExternalImage?: string
  location: string
  username: string
  points: number
  prize: number
  rankJump: number
  scoreJump: number
  leaderboardId?: number
  section?: string
}
