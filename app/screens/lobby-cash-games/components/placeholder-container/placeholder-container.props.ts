import { ViewStyle } from "react-native"

export interface PlaceholderContainerProps {
  /**
  * Array of placeholders.
  */
  placeholders: { width?: number, height?: number, left?: number, top?: number }[]
  /**
  * Array of placeholders.
  */
  visible: boolean
  /**
  * Array of placeholders.
  */
  containerStyle?: ViewStyle
  /**
  * Fade-out animation duration.
  */
  fadeDuration?: number
  /**
  * height of list item.
  */
  tileHeight: number

  /**
  * Number of placeholder items on tile.
  */
  itemsOnOneTile: number

  /**
  * Duration of animation.
  */
  duration?: number,

  /**
   * Angle of shimmer.
   */
  angle?: number

  /**
   * CallBack which trigger after animation is finished.
   */
  onAnimationFinished?: () => void
}
