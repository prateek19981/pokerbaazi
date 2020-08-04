import { GestureResponderEvent } from 'react-native'

export interface TableDrawerProps {
  onTap?: (e: GestureResponderEvent) => void
  userAvatarId?: number
  userNickname?: string
  userLevel?: string
  userLevelImageId?: number
}
