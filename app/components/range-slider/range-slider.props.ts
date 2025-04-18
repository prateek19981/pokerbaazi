import { StyleProp, ViewStyle } from 'react-native'

export interface RangeSliderAnimatedProps {
  /**
   * Type of slider.
   */
  type?: 'range' | 'value'

  /**
   * Slider current value.
   */
  value?: number

  /**
   * Snap mode.
   */
  snapping?: boolean

  /**
   * Whether to transfer control to another handle whenever previous handle crosses next handle position.
   */
  transferControl?: boolean

  /**
   * Step size for the snapping mode.
   */
  step?: number

  /**
   * Slider range maximum value.
   */
  valueMax?: number

  /**
   * Slider range minimum value.
   */
  valueMin?: number

  /**
   * Slider minimum value.
   */
  sliderMin?: number

  /**
   * Slider maximum value.
   */
  sliderMax?: number

  /**
   * Is slider orientation horizontal.
   */
  horizontal?: boolean

  /**
   * Active color of slider bar.
   */
  activeColor?: string

  /**
   * In-active color of slider bar.
   */
  inActiveColor?: string

  /**
   * Minimum range button image.
   */
  imageRangeMinimum?: string

  /**
   * Maximum range button image.
   */
  imageRangeMaximum?: string

  /**
   * Type of slider.
   */
  handleType?: 'image' | 'circle'

  /**
   * Handle button size.
   */
  handleSize?: number

  /**
   * Width of the slider bar.
   */
  barWidth?: number

  /**
   * Style properties of slider container.
   */
  containerStyle?: StyleProp<ViewStyle>

  /**
   * Style properties of active bar.
   */
  activeBarStyle?: ViewStyle

  /**
   * Style properties of inactive bar.
   */
  inActiveBarStyle?: ViewStyle

  /**
   * Slider handle image source.
   */
  handleImage?: CustomImageSourceType

  /**
   * Slider handle image source for minimum range.
   */
  handleImageRangeMin?: CustomImageSourceType

  /**
   * Slider handle image source for maximum range.
   */
  handleImageRangeMax?: CustomImageSourceType

  /**
   * Precise calculations.
   */
  precise?: boolean

  /**
   * Called on slider value changes.
   */
  onValueChange?: (value: number) => void

  /**
   * Called on slider range changes.
   */
  onSelectedRangeChange?: (rangeSelected: { maximum: number; minimum: number }) => void

  /**
   * Debounce delay.
   */
  debounceDelay?: number

  /**
   * Enable debounce.
   */
  isDebounce?: boolean

  /**
   * To disable the slider
   */
  disabled?: boolean

  /**
   * type of the slider i.e. reanimated or animated (old)
   */
  sliderType?: string
}
