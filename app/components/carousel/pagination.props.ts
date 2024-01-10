import { Animated } from 'react-native'

export interface PaginationProps {

  /**
   * Total number of dots
   */
  total: number

  /**
   * Animated.Value which contains current index value
   * and should be used for animation.
   */
  animatedIndex: Animated.AnimatedInterpolation

  /**
   * Theme of color dots
   */
  theme?: 'dark' | 'light'

  /**
   * Color of pagination dots
   */
  paginationDotsColor?: string

}
