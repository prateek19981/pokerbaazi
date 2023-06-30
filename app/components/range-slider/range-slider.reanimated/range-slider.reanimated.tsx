import { TextInput, TextInputProps, View } from 'react-native'
import React, { FunctionComponent, forwardRef, useEffect, useImperativeHandle, useRef } from 'react'
import { PanGestureHandler, TouchableHighlight } from 'react-native-gesture-handler'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  runOnJS,
  useAnimatedProps,
  withTiming,
} from 'react-native-reanimated'
import { makeStyles } from './range-slider.reanimated.styles'
import { CustomImage } from '../../custom-native-components'
import { images } from '@utils'
import { useTheme } from '@theme'

export interface RangeSliderReanimatedProps {
  ref?: React.Ref<any>
  sliderWidth: number
  min: number
  max: number
  step?: number;
  unit?: string
  minIntValue?: number
  maxIntValue?: number
  rangeValue?: number
  single?: boolean
  editable?: boolean
  minThumb?: any
  maxThumb?: any
  showMinValue?: boolean
  showMaxValue?: boolean
  onValueChange?: (value: number) => void
  isDarkTheme?: boolean
  sliderType?: string
}

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput)

const SLIDER_OFFSET = 24
const POSITION_OFFSET = 10

export const RangeSliderReanimated: FunctionComponent<RangeSliderReanimatedProps> = forwardRef(
  (
    {
      sliderWidth,
      max,
      min,
      step = 1,
      unit = '',
      minIntValue = 0,
      maxIntValue = 0,
      rangeValue,
      single = true,
      editable = false,
      minThumb,
      maxThumb = 'image_thumb_slider_gameplay',
      showMinValue = false,
      showMaxValue = false,
      isDarkTheme = false,
      onValueChange = (value: number) => {},
    }: RangeSliderReanimatedProps,
    ref: React.Ref<any>,
  ) => {
    const initialPosition = (minIntValue / max) * sliderWidth
    let initialPosition2 = (maxIntValue / max) * sliderWidth
    const positionDiff = initialPosition2 - initialPosition
    if (positionDiff < SLIDER_OFFSET) initialPosition2 = initialPosition2 - positionDiff + SLIDER_OFFSET

    const validatedRange = rangeValue > max ? max : rangeValue < min ? min : rangeValue

    const position = useSharedValue(0)
    const position2 = useSharedValue(sliderWidth)
    const minValue = useSharedValue(minIntValue)
    const maxValue = useSharedValue(maxIntValue)
    const sliderValue = useSharedValue(validatedRange)

    const rangeDiff = max - min || 1
    const positionStep = (sliderWidth / rangeDiff) * step
    const sliderOffset = validatedRange === max ? 0 : SLIDER_OFFSET

    useEffect(() => {
      position.value = withTiming(minIntValue ? initialPosition : 0)
      position2.value = withTiming(maxIntValue ? initialPosition2 : validatedRange ? (validatedRange / max) * sliderWidth - POSITION_OFFSET - sliderOffset : sliderWidth)
      minValue.value = withTiming(minIntValue)
      maxValue.value = withTiming(maxIntValue)
      sliderValue.value = withTiming(validatedRange)
    }, [min, max, minIntValue, maxIntValue, sliderWidth])

    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDarkTheme || isDark)
    const oldSliderValue = useRef(validatedRange)

    const updateSliderValues = (minPosition: number, maxPosition: number) => {
      if (single) {
        const newSliderValue = maxPosition <= 0 ? min : maxPosition >= sliderWidth ? max : Math.round((min + Math.round(maxPosition / (sliderWidth / ((max - min) / step))) * step) * 10) / 10
        sliderValue.value = newSliderValue
        if (oldSliderValue.current !== newSliderValue) {
          onValueChange && onValueChange(newSliderValue)
          oldSliderValue.current = newSliderValue
        }
      } else {
        minValue.value = minPosition <= 0 ? min : Math.round((min + Math.round(minPosition / (sliderWidth / ((max - min) / step))) * step) * 10) / 10
        maxValue.value = maxPosition >= sliderWidth ? max : Math.round((min + Math.round(maxPosition / (sliderWidth / ((max - min) / step))) * step) * 10) / 10
      }
    }

    const updateSliderPositions = (value: number, minPosition = false) => {
      const numerator = (value - min) || 1
      const denominator = (max - min) * step || 1
      const assumedPosition = Math.round(((numerator * sliderWidth) / denominator) * step)

      if (single) {
        if (assumedPosition < position.value) {
          position2.value = withTiming(position.value)
        } else if (assumedPosition > sliderWidth) {
          position2.value = withTiming(sliderWidth)
        } else {
          position2.value = withTiming(assumedPosition)
        }
      } else {
        if (minPosition) {
          if (assumedPosition < 0) position.value = withTiming(0)
          else if (assumedPosition >= position2.value - SLIDER_OFFSET) position.value = withTiming(position2.value)
          else position.value = withTiming(assumedPosition)
        } else {
          if (assumedPosition <= position.value + SLIDER_OFFSET) position2.value = withTiming(position.value)
          else if (assumedPosition > sliderWidth) position2.value = withTiming(sliderWidth)
          else position2.value = withTiming(assumedPosition)
        }
      }
    }

    const minPositionGestureHandler = useAnimatedGestureHandler({
      onStart: (_, ct: any) => {
        ct.startX = position.value
      },
      onActive: (e, ct: any) => {
        const translatedX = Math.round((ct.startX + e.translationX) / positionStep) * positionStep

        if (translatedX > position2.value && position.value === position2.value - SLIDER_OFFSET) return
        if (translatedX < 0) {
          position.value = 0
          runOnJS(updateSliderValues)(position.value, position2.value)
        } else if (translatedX > position2.value) {
          position.value = withTiming(position2.value - SLIDER_OFFSET)
          runOnJS(updateSliderValues)(position2.value, position2.value)
        } else {
          position.value = translatedX
          runOnJS(updateSliderValues)(translatedX, position2.value)
        }
      },
    })

    const maxPositionGestureHandler = useAnimatedGestureHandler({
      onStart: (_, ct: any) => {
        ct.startX = position2.value
      },
      onActive: (e, ct: any) => {
        const translatedX = Math.round((ct.startX + e.translationX) / positionStep) * positionStep

        if (translatedX < position.value && position2.value === position.value + SLIDER_OFFSET) return
        if (translatedX > sliderWidth) {
          position2.value = sliderWidth
          runOnJS(updateSliderValues)(position.value, position2.value)
        } else if (translatedX < position.value) {
          position2.value = single ? position.value : withTiming(position.value + SLIDER_OFFSET)
          runOnJS(updateSliderValues)(position.value, position.value)
        } else {
          position2.value = translatedX
          runOnJS(updateSliderValues)(position.value, translatedX)
        }
      },
    })

    const sliderPositionGestureHandler = useAnimatedGestureHandler({
      onStart: (e, ct: any) => {
        const translatedX = Math.round(e.x / positionStep) * positionStep

        if (translatedX > sliderWidth || sliderWidth - e.x < e.x - translatedX) {
          position2.value = sliderWidth
        } else if (translatedX < 0 && !single) {
          position.value = 0
        } else if (translatedX < position.value && single) {
          position2.value = position.value
        } else if (position2.value - translatedX > translatedX - position.value && !single) {
          position.value = translatedX
          ct.startX = e.x
        } else {
          position2.value = translatedX
          ct.startX = e.x
        }
        runOnJS(updateSliderValues)(position.value, position2.value)
      },
      onActive: (e) => {
        let translatedX = Math.round(e.x / positionStep) * positionStep
        if (sliderWidth - e.x < e.x - translatedX) translatedX = sliderWidth

        if ((translatedX >= 0 && translatedX <= sliderWidth && !single) || (translatedX >= position.value && translatedX <= sliderWidth && single)) {
          if (position2.value - translatedX > translatedX - position.value && !single) {
            position.value = translatedX
            runOnJS(updateSliderValues)(translatedX, position2.value)
          } else {
            position2.value = translatedX
            runOnJS(updateSliderValues)(position.value, translatedX)
          }
        }
      },
    })

    const minPositionStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: single ? 0 : position.value < POSITION_OFFSET ? POSITION_OFFSET : position.value > sliderWidth - SLIDER_OFFSET - POSITION_OFFSET ? sliderWidth - SLIDER_OFFSET - POSITION_OFFSET : position.value }],
    }))

    const maxPositionStyle = useAnimatedStyle(() => {
      let translateX = 0
      if (single) {
        translateX = position2.value < POSITION_OFFSET ? POSITION_OFFSET : position2.value > sliderWidth - POSITION_OFFSET ? sliderWidth - POSITION_OFFSET : position2.value
      } else {
        translateX = position2.value < SLIDER_OFFSET + POSITION_OFFSET ? SLIDER_OFFSET + POSITION_OFFSET : position2.value > sliderWidth - POSITION_OFFSET ? sliderWidth - POSITION_OFFSET : position2.value
      }

      return {
        transform: [{ translateX }],
      }
    })

    const sliderStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: single ? 0 : position.value }],
      width: single ? position2.value : position2.value - position.value,
    }))

    const minLabelText = useAnimatedProps(() => {
      return {
        text: `${Math.round(minValue.value * 100) / 100}${unit}`,
      } as TextInputProps
    })

    const maxLabelText = useAnimatedProps(() => {
      return {
        text: `${Math.round(maxValue.value * 100) / 100}${unit}`,
      } as TextInputProps
    })

    const valueLabelText = useAnimatedProps(() => {
      return {
        text: `${Math.round(sliderValue.value * 100) / 100}${unit}`,
      } as TextInputProps
    })

    const buyInText = useAnimatedProps(() => {
      return {
        text: `You will be seated with ${sliderValue.value}${unit} of the table max buy-in`,
      } as TextInputProps
    })

    const autoTopupText = useAnimatedProps(() => {
      return {
        text: `If your stack drops below ${minValue.value}${unit} of the table max buy-in, your stack will automatically be topped up to ${maxValue.value}${unit} of the table max buy-in`,
      } as TextInputProps
    })

    const handleMaxValueChange = (value: string) => {
      if (!value) return

      const valueInt = parseInt(value, 10)
      if (single) sliderValue.value = valueInt
      else maxValue.value = valueInt

      if (single) {
        if (valueInt > max) updateSliderPositions(max, false)
        else if (valueInt < min) updateSliderPositions(min, false)
        else updateSliderPositions(valueInt, false)
      } else {
        if (valueInt < minValue.value) updateSliderPositions(minValue.value, false)
        else if (valueInt > max) updateSliderPositions(max, false)
        else updateSliderPositions(valueInt, false)
      }
    }

    const handleMinValueChange = (value: string) => {
      if (!value) return
      const valueInt = parseInt(value, 10)
      minValue.value = valueInt
      if (valueInt > maxValue.value) updateSliderPositions(maxValue.value, true)
      else if (valueInt < min) updateSliderPositions(min, true)
      else updateSliderPositions(valueInt, true)
    }

    const validateValues = () => {
      if (single && sliderValue.value !== undefined) {
        if (sliderValue.value > max) sliderValue.value = max
        if (sliderValue.value < min) sliderValue.value = min
      } else {
        if (maxValue.value < minValue.value) maxValue.value = minValue.value
        else if (minValue.value > maxValue.value) minValue.value = maxValue.value
        else if (maxValue.value > max) maxValue.value = max
        else if (minValue.value < min) minValue.value = min
      }
    }

    useImperativeHandle(ref, () => ({
      getValues: () => {
        return {
          min: minValue.value,
          max: maxValue.value,
          value: sliderValue.value,
        }
      },
      setValue: (value: number) => {
        sliderValue.value = value
        updateSliderPositions(value)
      },
    }))

    console.log('REEEENDDERERERERE-RANGE')
    return (
      <TouchableHighlight>
        <View style={[styles.SliderContainer, { width: sliderWidth }]}>
          <PanGestureHandler onGestureEvent={sliderPositionGestureHandler}>
            <Animated.View>
              <View style={[styles.SliderBack, { width: sliderWidth }]} />
              <Animated.View style={[sliderStyle, styles.SliderFront]} />
            </Animated.View>
          </PanGestureHandler>
          {(!single || showMinValue) && (
            <PanGestureHandler onGestureEvent={single ? undefined : minPositionGestureHandler}>
              <Animated.View style={[minPositionStyle, styles.Thumb]}>
                {!single && <CustomImage source={images[minThumb || maxThumb]} style={styles.ThumbImage} />}
                {showMinValue && <Animated.View style={styles.MinLabel}>
                  <AnimatedTextInput
                    style={[styles.MinLabelText, single && styles.SingleText]}
                    animatedProps={minLabelText}
                    editable={editable}
                    defaultValue={`${minIntValue}${unit}`}
                    onChangeText={(text) => handleMinValueChange(text)}
                    onBlur={validateValues}
                  />
                </Animated.View>}
              </Animated.View>
            </PanGestureHandler>
          )}
          <PanGestureHandler onGestureEvent={maxPositionGestureHandler}>
            <Animated.View style={[maxPositionStyle, styles.Thumb]}>
              <CustomImage source={images[maxThumb]} style={styles.ThumbImage} />
              {showMaxValue && <Animated.View style={styles.MaxLabel}>
                <AnimatedTextInput
                  style={[styles.MaxLabelText, single && styles.NormalText]}
                  animatedProps={single ? valueLabelText : maxLabelText}
                  editable={editable}
                  defaultValue={`${single ? validatedRange : maxIntValue}${unit}`}
                  onChangeText={(text) => handleMaxValueChange(text)}
                  onBlur={validateValues}
                />
              </Animated.View>}
            </Animated.View>
          </PanGestureHandler>
        </View>
      </TouchableHighlight>
    )
  },
)
