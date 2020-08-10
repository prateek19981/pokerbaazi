import { ImageStyle, StyleProp } from 'react-native'

export interface IconAvatarProps {
  icon: string
  style?: StyleProp<ImageStyle>
  activeOpacity?: number,
  onPress?: () => void
}
