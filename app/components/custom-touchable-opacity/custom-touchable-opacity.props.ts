import { TouchableOpacityProps } from 'react-native'
import { ReactNode } from 'react'

export interface CustomTouchableOpacityProps extends TouchableOpacityProps {
  label?: string
  debounceDelay?: number
  children?: ReactNode[] | ReactNode
  isAnimated?: boolean
}
