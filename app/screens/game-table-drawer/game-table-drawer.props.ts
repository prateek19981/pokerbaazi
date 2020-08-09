import { GestureResponderEvent } from 'react-native'

export interface GameTableDrawerProps {
  onTap?: (e: GestureResponderEvent) => void
  userAvatarId?: number
  userNickname?: string
  userLevel?: string
  userLevelImageId?: number
}
