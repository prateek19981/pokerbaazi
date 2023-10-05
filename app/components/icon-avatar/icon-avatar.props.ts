import { ImageStyle, StyleProp } from 'react-native'

export interface IconAvatarProps {
  icon: string
  animated?: boolean
  style?: StyleProp<ImageStyle>
  onPress?: () => void
  showRing?: boolean
}
