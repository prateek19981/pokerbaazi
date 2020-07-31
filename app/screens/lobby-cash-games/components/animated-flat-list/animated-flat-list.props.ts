import { FlatListProps as FlatListPropsRN, Animated } from 'react-native'

export interface AnimatedFlatListProps extends FlatListPropsRN<any> {
  /**
   * Is updating of data should be animated.
   */
  shouldAnimate: boolean

  /**
   * Shows when list is empty
   */
  isEmptyList: boolean

   /**
   * Additional margin applied to layout
   */
  layoutMargin: number

  /**
   * Height of item.
   */
  itemHeight: number

  /**
   * Animated value position of scroll.
   */
  scrollPosition: Animated.Value
}
