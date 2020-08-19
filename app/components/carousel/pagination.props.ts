import Animated from 'react-native-reanimated'

export interface PaginationProps {

  /**
   * Total number of dots
   */
  total: number

  /**
   * Animated.Value which contains current index value
   * and should be used for animation.
   */
  animatedIndex: Animated.Node<number>

  /**
   * Theme of color dots
   */
  theme?: 'dark' | 'light'
}
