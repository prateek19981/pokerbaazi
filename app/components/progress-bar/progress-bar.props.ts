import { StyleProp, ViewProps, ViewStyle } from 'react-native'

export interface ProgressBarProps extends ViewProps {
  /**
   * Width of progress bar.
   */
  width: number

  /**
   * Current progress in percentage from 0 to 100.
   */
  progress: number

  /**
   * Style of progress.
   */
  progressStyle?: StyleProp<ViewStyle>

  /**
   * Style of progress container.
   */
  style?: StyleProp<ViewStyle>
  duration?: number
}
