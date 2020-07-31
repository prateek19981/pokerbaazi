import { Animated } from "react-native";

export interface PlaceholderProps {
  /**
   * Style of placeholder.
   */
  style?: any

  /**
   * Top offset of placeholder.
   */
  top: number

  /**
   * Left offset of placeholder.
   */
  left: number

  /**
   * Width of placeholder.
   */
  width?: number

  /**
   * Height of placeholder.
   */
  height?: number

  /**
   * Width of the shimmer.
   */
  shimmerWidth?: number

  /**
   * Height of the shimmer.
   */
  shimmerHeight?: number

  /**
   * Duration of fade animation.
   */
  fadeDuration?: number

  /**
   * Duration of animation.
   */
  duration?: number

  /**
   * An array of at least two color values that represents gradient colors.
   */
  colors?: string[]

  /**
   * Reverse the animation.
   */
  reverse?: boolean

  /**
   * Auto run the animation.
   */
  autoRun?: boolean

  /**
   * Allows placeholder to display or not.
   */
  visible?: boolean

  /**
   * Background color of placeholder.
   */
  backgroundColor?: string

  /**
   * Location of each gradient color stop.
   */
  location?: number[]

  /**
   * Angle of gradient
   */
  angle?: number

  /**
   * Whether to optimize animation with math.
   */
  optimize?: boolean

  /**
   * Animated Value for shimmer animation
   */
  animateValue: Animated.Value

  /**
   * Animated Value for opacity animation
   */
  opacity: Animated.Value

  /**
   * Animated props
   */
  animationProps: {
    x1: number
    y1: number
    x2: number
    y2: number
    startPosition: number
    endPosition: number
  }

}
