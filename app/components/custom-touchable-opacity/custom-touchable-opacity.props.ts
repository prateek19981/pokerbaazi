import { TouchableOpacityProps } from 'react-native'

export interface CustomTouchableOpacityProps extends TouchableOpacityProps {
  label?: string
  debounceDelay?: number
  children?: Element[] | Element
  isAnimated?: boolean
}
