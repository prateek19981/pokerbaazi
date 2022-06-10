import { GestureResponderEvent } from 'react-native'

export interface LobbyDrawerProps {
  onTap?: (e: GestureResponderEvent) => void
  userAvatarId?: number
  userNickname?: string
  userLevel?: string
  userLevelImageId?: number,
  showUpdateUsernameNudge?: boolean
}
