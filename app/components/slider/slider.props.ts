import { ViewStyle, ImageSourcePropType } from 'react-native'

export interface SliderProps {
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
   * Precise mode.
   */
  precise?: number

  /**
   * Slider range maximum value.
   */
  rangeMaxValue?: number

  /**
   * Slider range minimum value.
   */
  rangeMinValue?: number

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
  containerStyle?: ViewStyle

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
  handleImage?: ImageSourcePropType,

  /**
   * Slider handle image source for minimum range.
   */
  handleImageRangeMin?: ImageSourcePropType,

  /**
   * Slider handle image source for maximum range.
   */
  handleImageRangeMax?: ImageSourcePropType,

  /**
   * Tranfer slider control on overlap deafult:fasle.
   */
  transferControl?: boolean,

  /**
   * Called on slider value changes.
   */
  onValueChange?: (value: number) => void

  /**
   * Called on slider range changes.
   */
  onSelectedRangeChange?: (rangeSelected: { maximum: number, minimum: number }) => void
}
