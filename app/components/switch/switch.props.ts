import { StyleProp, ViewStyle } from 'react-native'

export interface SwitchProps {
  value?: boolean
  onValueChange?: (value) => void
  thumbColor?: string
  trackColor?: string
  disabled?: boolean
  activeTrackColor?: string
  inActiveTrackColor?: string
  thumbStyle?: StyleProp<ViewStyle>
  style?: StyleProp<ViewStyle>
  pointerEvents?: 'none' | 'auto' | 'box'
}
