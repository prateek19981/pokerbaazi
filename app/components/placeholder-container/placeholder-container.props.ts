import { ViewStyle } from 'react-native'

export interface PlaceholderContainerProps {
  placeholders: { width?: number, height?: number, left?: number, top?: number }[]
  visible: boolean
  containerStyle?: ViewStyle
  fadeDuration?: number
  tileHeight: number
  itemsOnOneTile: number
  duration?: number,
  angle?: number
  onAnimationFinished?: () => void,
  fadeDelay?: number
}
