import { ViewStyle } from 'react-native'

export interface PlaceholderProps {
  placeholders: { width?: number; height?: number; left?: number; top?: number }[]
  visible: boolean
  containerStyle?: ViewStyle
  fadeDuration?: number
  tileHeight: number
  itemsOnOneTile: number
  duration?: number
  fadeDelay?: number
  angle?: number
  onAnimationFinished?: () => void
  colors?: string[]
  backgroundColor?: string
  location?: number[]
}
