import { Animated } from 'react-native'

export interface AnimatedFilterButtonProps {
  isSelected: Animated.Value

  onPress: any

  title: any

  iconPosition?: any

  selectedColor?: string

}
