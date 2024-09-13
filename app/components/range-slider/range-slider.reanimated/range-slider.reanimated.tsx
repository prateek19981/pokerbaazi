import React, { forwardRef, useLayoutEffect, useImperativeHandle, useState, Ref } from 'react'
import { StyleProp, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { PanGestureHandler, TouchableHighlight } from 'react-native-gesture-handler'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  runOnJS
} from 'react-native-reanimated'
import { makeStyles } from './range-slider.reanimated.styles'
import { CustomFastText, CustomImage, CustomText, CustomTextInput, CustomView } from '../../custom-native-components'
import { Device, convertNumberToCommasKLC, debounce } from '@utils'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { getImage, ImageType } from '@assets'

export interface RangeSliderReanimatedRef {
  getValues: () => { min: number; max: number; value: number }
  setValue: (value: number) => void
}

export interface RangeSliderReanimatedProps {
  ref?: Ref<RangeSliderReanimatedRef>
  sliderWidth?: number
  min: number
  max: number
  step?: number
  unit?: string
  minIntValue?: number
  maxIntValue?: number
  rangeValue?: number
  single?: boolean
  editable?: boolean
  minThumb?: ImageType
  maxThumb?: ImageType
  sliderId?: string | null
  showMinValue?: boolean
  showMaxValue?: boolean
  onValueChange?: (value: number, isMinimum?: boolean) => void
  isDarkTheme?: boolean
  sliderType?: string
  debounceDelay?: number
  isVertical?: boolean
  thumbWidth?: number
  thumbHeight?: number
  customSliderStyle?: StyleProp<ViewStyle>
  maxMinIntValue?: number
  minMaxIntValue?: number
  getPointerTextValue?: (isMinValue: boolean, minValue, maxValue, single, sliderValue) => string
  minLabelStyle?: StyleProp<ViewStyle>
  maxLabelStyle?: StyleProp<ViewStyle>
  containerStyle?: StyleProp<ViewStyle>
  labelTextStyle?: StyleProp<TextStyle>
  customThumbStyle?: StyleProp<ImageStyle>
  currentStack?: number
  barHeight?: number
}

const SLIDER_OFFSET = 26
const SLIDER_WIDTH_OFFSET = 32

export const RangeSliderReanimated = forwardRef(
  (
    {
      barHeight = 10,
      sliderWidth = Device.screenWidth - SLIDER_WIDTH_OFFSET,
      max,
      min,
      step = 1,
      unit = '',
      minIntValue = 0,
      maxIntValue = 0,
      rangeValue = 0,
      single = true,
      editable = false,
      minThumb,
      maxThumb = 'image_thumb_slider_gameplay' as ImageType,
      sliderId = null,
      showMinValue = false,
      showMaxValue = false,
      isDarkTheme = false,
      onValueChange = (value: number, isMinimum?: boolean) => {},
      debounceDelay = 10,
      isVertical = false,
      thumbWidth = 44,
      thumbHeight = 22,
      customSliderStyle,
      customThumbStyle = {},
      maxMinIntValue = 0,
      minMaxIntValue = 0,
      getPointerTextValue,
      minLabelStyle,
      maxLabelStyle,
      containerStyle,
      labelTextStyle,
      currentStack = 0
    }: RangeSliderReanimatedProps,
    ref: Ref<RangeSliderReanimatedRef>
  ) => {
    const POSITION_OFFSET = barHeight || (isVertical ? 6 : 10)
    const isNoRangeAvailable = min === max
    const rangeDiff = max - min || max
    const validatedRange = rangeValue > max ? max : rangeValue < min ? min : rangeValue < minIntValue ? minIntValue : rangeValue - min
    const positionStep = (sliderWidth / rangeDiff) * step

    let minInitialPosition = ((minIntValue < min ? 0 : minIntValue - min) / rangeDiff) * sliderWidth
    let maxInitialPosition = ((maxIntValue - min) / rangeDiff) * sliderWidth
    const positionDiff = Math.abs(maxInitialPosition - minInitialPosition)

    if (positionDiff < SLIDER_OFFSET && maxInitialPosition - positionDiff + SLIDER_OFFSET <= sliderWidth) maxInitialPosition = maxInitialPosition - positionDiff + SLIDER_OFFSET
    else if (positionDiff < SLIDER_OFFSET && maxInitialPosition - positionDiff + SLIDER_OFFSET > sliderWidth) minInitialPosition = minInitialPosition - positionDiff - SLIDER_OFFSET

    const firstPosition = useSharedValue(minIntValue ? minIntValue === min ? 0 : minInitialPosition : 0, true)
    const secondPosition = useSharedValue(isNoRangeAvailable ? sliderWidth : maxIntValue ? maxIntValue === max ? sliderWidth : maxInitialPosition : validatedRange ? rangeValue === min && rangeValue >= minIntValue ? 0 : validatedRange === max ? sliderWidth : (validatedRange / rangeDiff) * sliderWidth : 0, true)

    const [minValue, setMinValue] = useState<number>(minIntValue)
    const [maxValue, setMaxValue] = useState<number>(maxIntValue)
    const [sliderValue, setSliderValue] = useState<number>(validatedRange)

    useLayoutEffect(() => {
      firstPosition.value = minIntValue ? minIntValue === min ? 0 : minInitialPosition : 0
      secondPosition.value = isNoRangeAvailable ? sliderWidth : maxIntValue ? maxIntValue === max ? sliderWidth : maxInitialPosition : validatedRange ? rangeValue === min && rangeValue >= minIntValue ? 0 : validatedRange === max ? sliderWidth : (validatedRange / rangeDiff) * sliderWidth : 0

      setMinValue(minIntValue)
      setMaxValue(maxIntValue)
      setSliderValue(validatedRange)
    }, [min, max, minIntValue, maxIntValue, sliderWidth])

    const { colors, isDark } = useTheme()
    const styles = makeStyles(colors, isDarkTheme || isDark, thumbWidth, thumbHeight)

    const _onValueChange = debounceDelay && !!onValueChange ? debounce(onValueChange, debounceDelay) : onValueChange

    const updateSliderValues = (minPosition: number | null, maxPosition: number): void => {
      if (single) {
        const newSliderValue = maxPosition <= 0 ? min : maxPosition >= sliderWidth ? max : Math.round((min + Math.round(maxPosition / (sliderWidth / ((max - min) / step))) * step) * 10) / 10
        _onValueChange && _onValueChange(newSliderValue)
        setSliderValue(newSliderValue)
      } else {
        const sMinValue = (minPosition ?? min) <= 0 ? min : Math.round((min + Math.round((minPosition ?? min) / (sliderWidth / ((max - min) / step))) * step) * 10) / 10
        const sMaxValue = maxPosition >= sliderWidth ? max : Math.round((min + Math.round(maxPosition / (sliderWidth / ((max - min) / step))) * step) * 10) / 10
        const finalMin = sMinValue > sMaxValue ? sMaxValue : sMinValue > maxValue ? maxValue : sMinValue < min ? min : sMinValue
        const finalMax = sMaxValue < sMinValue ? sMinValue : sMaxValue < minValue ? minValue : sMaxValue > max ? max : sMaxValue

        if (minPosition !== null) {
          setMinValue(finalMin)
          _onValueChange && _onValueChange(finalMin, true)
        } else if (maxPosition) {
          setMaxValue(finalMax)
          _onValueChange && _onValueChange(finalMax)
        }
      }
    }

    const updateSliderPositions = (value: number, minPosition = false): void => {
      const numerator = isNoRangeAvailable ? max : value - min
      const denominator = (max - min) * step || 1
      const assumedPosition = Math.round(((numerator * sliderWidth) / denominator) * step)

      if (single) {
        if (assumedPosition < firstPosition.value) secondPosition.value = firstPosition.value
        else if (assumedPosition > sliderWidth) secondPosition.value = sliderWidth
        else secondPosition.value = assumedPosition
      } else {
        if (minPosition) {
          if (assumedPosition < 0) firstPosition.value = 0
          else if (assumedPosition >= secondPosition.value - SLIDER_OFFSET) firstPosition.value = secondPosition.value
          else firstPosition.value = assumedPosition
        } else {
          if (assumedPosition <= firstPosition.value + SLIDER_OFFSET) secondPosition.value = firstPosition.value
          else if (assumedPosition > sliderWidth) secondPosition.value = sliderWidth
          else secondPosition.value = assumedPosition
        }
      }
    }

    const minPositionGestureHandler = useAnimatedGestureHandler({
      onStart: (_, ct: any) => {
        ct.startX = firstPosition.value
        ct.startY = firstPosition.value
      },
      onActive: (event, ct: any) => {
        const translation = isVertical ? ct.startY - event.translationY : ct.startX + event.translationX
        const translatedX = Math.round(translation / positionStep) * positionStep

        if (maxMinIntValue && translatedX > ((maxMinIntValue * positionStep) + SLIDER_OFFSET)) return

        if (Math.round(translatedX) > Math.round(secondPosition.value) || firstPosition.value === secondPosition.value - SLIDER_OFFSET) return
        if (translatedX < 0) {
          firstPosition.value = 0
          runOnJS(updateSliderValues)(0, secondPosition.value)
        } else if (translatedX >= secondPosition.value - SLIDER_OFFSET) {
          const newSliderPosition = secondPosition.value - SLIDER_OFFSET < 0 ? secondPosition.value : secondPosition.value - SLIDER_OFFSET
          firstPosition.value = newSliderPosition
          runOnJS(updateSliderValues)(secondPosition.value, secondPosition.value)
        } else {
          firstPosition.value = translatedX
          runOnJS(updateSliderValues)(translatedX, secondPosition.value)
        }
      }
    })

    const maxPositionGestureHandler = useAnimatedGestureHandler({
      onStart: (_, ct: any) => {
        ct.startX = secondPosition.value
        ct.startY = secondPosition.value
      },
      onActive: (event, ct: any) => {
        const translation = isVertical ? ct.startY - event.translationY : ct.startX + event.translationX
        const translatedX = Math.round(translation / positionStep) * positionStep

        if (minMaxIntValue && translatedX < ((minMaxIntValue * positionStep) - SLIDER_OFFSET)) return

        if (Math.round(translatedX) < Math.round(firstPosition.value) || secondPosition.value === firstPosition.value + SLIDER_OFFSET) return
        if (translatedX > sliderWidth) {
          secondPosition.value = sliderWidth
          runOnJS(updateSliderValues)(null, sliderWidth)
        } else if (translatedX <= firstPosition.value + SLIDER_OFFSET && !single) {
          const newSliderPosition = firstPosition.value + SLIDER_OFFSET > sliderWidth ? firstPosition.value : firstPosition.value + SLIDER_OFFSET
          secondPosition.value = single ? firstPosition.value : newSliderPosition
          runOnJS(updateSliderValues)(null, firstPosition.value)
        } else {
          secondPosition.value = translatedX
          runOnJS(updateSliderValues)(null, translatedX)
        }
      }
    })

    const sliderPositionGestureHandler = useAnimatedGestureHandler({
      onStart: (event) => {
        const translatedX = Math.round(event.x / positionStep) * positionStep
        const maxTranslation = ((maxMinIntValue || max) * positionStep) + SLIDER_OFFSET
        const minTranslation = ((minMaxIntValue || min) * positionStep) - SLIDER_OFFSET

        if (translatedX > sliderWidth || sliderWidth - event.x < event.x - translatedX) {
          secondPosition.value = sliderWidth
          runOnJS(updateSliderValues)(null, sliderWidth)
        } else if (translatedX < 0 && !single) {
          firstPosition.value = 0
          runOnJS(updateSliderValues)(0, secondPosition.value)
        } else if (translatedX < firstPosition.value && single) {
          secondPosition.value = firstPosition.value
          runOnJS(updateSliderValues)(null, firstPosition.value)
        } else if (secondPosition.value - translatedX > translatedX - firstPosition.value && !single) {
          if (maxMinIntValue && translatedX > maxTranslation) {
            firstPosition.value = maxMinIntValue * positionStep
            runOnJS(updateSliderValues)(maxMinIntValue * positionStep, secondPosition.value)
          } else {
            firstPosition.value = translatedX
            runOnJS(updateSliderValues)(translatedX, secondPosition.value)
          }
        } else {
          if (minMaxIntValue && translatedX < minTranslation) {
            secondPosition.value = minMaxIntValue * positionStep
            runOnJS(updateSliderValues)(null, minMaxIntValue * positionStep)
          } else {
            secondPosition.value = translatedX
            runOnJS(updateSliderValues)(null, translatedX)
          }
        }
      },
      onActive: (event) => {
        if (!single) return

        let translatedX = Math.round(event.x / positionStep) * positionStep
        if (sliderWidth - event.x < event.x - translatedX) translatedX = sliderWidth

        if ((translatedX >= 0 && translatedX <= sliderWidth && !single) || (translatedX >= firstPosition.value && translatedX <= sliderWidth && single)) {
          if (secondPosition.value - translatedX > translatedX - firstPosition.value && !single) {
            firstPosition.value = translatedX
            runOnJS(updateSliderValues)(translatedX, secondPosition.value)
          } else {
            secondPosition.value = translatedX
            runOnJS(updateSliderValues)(null, translatedX)
          }
        }
      }
    })

    const minPositionStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: single ? 0 : firstPosition.value < 0 ? 0 : firstPosition.value > sliderWidth - SLIDER_OFFSET ? sliderWidth - SLIDER_OFFSET : firstPosition.value }]
    }))

    const maxPositionStyle = useAnimatedStyle(() => {
      let translateX = 0
      if (single) {
        translateX = secondPosition.value < 0 ? 0 : secondPosition.value > sliderWidth ? sliderWidth : secondPosition.value
      } else {
        translateX = secondPosition.value < SLIDER_OFFSET ? SLIDER_OFFSET : secondPosition.value > sliderWidth ? sliderWidth : secondPosition.value
      }

      return {
        transform: [{ translateX }]
      }
    })

    const sliderStyle = useAnimatedStyle(() => ({
      transform: [{ translateX: single ? 0 : firstPosition.value }],
      width: single ? secondPosition.value : secondPosition.value - firstPosition.value
    }))

    const handleMaxValueChange = (value: string) => {
      if (!value) return

      const valueInt = parseInt(value, 10)
      if (single) setSliderValue(valueInt)
      else setMaxValue(valueInt)

      if (single) {
        if (valueInt > max) updateSliderPositions(max, false)
        else if (valueInt < min) updateSliderPositions(min, false)
        else updateSliderPositions(valueInt, false)
      } else {
        if (valueInt < minValue) updateSliderPositions(minValue, false)
        else if (valueInt > max) updateSliderPositions(max, false)
        else updateSliderPositions(valueInt, false)
      }
    }

    const handleMinValueChange = (value: string) => {
      if (!value) return

      const valueInt = parseInt(value, 10)
      setMinValue(valueInt)

      if (valueInt > maxValue) updateSliderPositions(maxValue, true)
      else if (valueInt < min) updateSliderPositions(min, true)
      else updateSliderPositions(valueInt, true)
    }

    const validateValues = () => {
      if (single && sliderValue !== undefined) {
        if (sliderValue > max) setSliderValue(max)
        if (sliderValue < min) setSliderValue(min)
      } else {
        if (maxValue < minValue) setMaxValue(minValue)
        if (minValue > maxValue) setMinValue(maxValue)
        if (maxValue > max) setMaxValue(max)
        if (minValue < min) setMinValue(min)
      }
    }

    useImperativeHandle(ref, () => ({
      getValues: () => ({
        min: minValue,
        max: maxValue,
        value: sliderValue
      }),
      setValue: (value: number) => {
        setMaxValue(value)
        setSliderValue(value)
        updateSliderPositions(value)
      }
    }))

    return (
      <CustomView style={isVertical && [styles.RaiseSliderContainer, { width: sliderWidth + SLIDER_OFFSET }]} pointerEvents={isNoRangeAvailable ? 'none' : 'auto'}>
        {sliderId === 'transfer-winnings' && <CustomView style={styles.StackContainer}>
          <CustomView style={styles.CurrentStack}>
            <CustomFastText style={styles.StackTextHeader}>{translate('pokerTable.currentStack')}</CustomFastText>
            <CustomFastText style={styles.StackText}>₹{convertNumberToCommasKLC(currentStack)}</CustomFastText>
          </CustomView>
          <CustomImage style={styles.ImageDoubleArrow} source={getImage('image_double_arrow')} />
          <CustomView style={styles.CurrentStack}>
            <CustomFastText style={styles.StackTextHeader}>{translate('pokerTable.offloadStack')}</CustomFastText>
            <CustomFastText style={styles.StackText}>₹{convertNumberToCommasKLC(currentStack - sliderValue)}</CustomFastText>
          </CustomView>
        </CustomView>}
        <TouchableHighlight>
          <PanGestureHandler onGestureEvent={sliderPositionGestureHandler}>
            <Animated.View style={[styles.SliderContainer, containerStyle, { width: sliderWidth + (isVertical ? POSITION_OFFSET : 0) }]}>
              <>
                <CustomView style={[styles.SliderBack, { width: sliderWidth, height: POSITION_OFFSET }, customSliderStyle]} />
                <Animated.View style={[sliderStyle, styles.SliderFront, { height: POSITION_OFFSET }, customSliderStyle]} />
              </>
              {(!single || showMinValue) && (
                <PanGestureHandler onGestureEvent={single ? undefined : minPositionGestureHandler}>
                  <Animated.View style={[minPositionStyle, styles.Thumb]}>
                    {!single && <CustomImage contentFit={'contain'} source={getImage(minThumb || maxThumb)} style={styles.ThumbImage} />}
                    {showMinValue && <Animated.View style={[styles.MinLabel, minLabelStyle]}>
                      <CustomTextInput
                        style={[styles.MinLabelText, single && styles.SingleText]}
                        editable={editable}
                        defaultValue={`${minIntValue}${unit}`}
                        value={typeof getPointerTextValue === 'function' ? getPointerTextValue(true, minValue, maxValue, single, sliderValue) : `${Math.round(minValue * 100) / 100}${unit}`}
                        onChangeText={(text) => handleMinValueChange(text)}
                        onBlur={validateValues}
                      />
                    </Animated.View>}
                  </Animated.View>
                </PanGestureHandler>
              )}
              <PanGestureHandler onGestureEvent={maxPositionGestureHandler}>
                <Animated.View style={[maxPositionStyle, styles.Thumb, isVertical && styles.VerticalThumb]}>
                  <CustomImage source={getImage(maxThumb)} contentFit={'contain'} style={[styles.ThumbImage, isVertical && styles.RaiseThumb, customThumbStyle]} />
                  {showMaxValue && <Animated.View style={[styles.MaxLabel, maxLabelStyle, single && showMinValue && styles.SingleMaxLabel]}>
                    <CustomTextInput
                      style={[styles.MaxLabelText, single && styles.NormalText, labelTextStyle]}
                      editable={editable}
                      defaultValue={`${single ? validatedRange : maxIntValue}${unit}`}
                      value={typeof getPointerTextValue === 'function' ? getPointerTextValue(false, minValue, maxValue, single, sliderValue) : `${Math.round((single ? sliderValue : maxValue) * 100) / 100}${unit}`}
                      onChangeText={(text) => handleMaxValueChange(text)}
                      onBlur={validateValues}
                    />
                  </Animated.View>}
                </Animated.View>
              </PanGestureHandler>
            </Animated.View>
          </PanGestureHandler>
        </TouchableHighlight>
        {sliderId === 'transfer-winnings' && <CustomView style={styles.RangeValues}>
          <CustomFastText style={styles.StackTextHeader}>₹{convertNumberToCommasKLC(min)}</CustomFastText>
          <CustomFastText style={styles.StackTextHeader}>₹{convertNumberToCommasKLC(max)}</CustomFastText>
        </CustomView>}
        {sliderId === 'default-buy-in' && <CustomText style={styles.SliderText}>{`You will be seated with ${sliderValue}${unit} of the table max buy-in`}</CustomText>}
        {sliderId === 'auto-top-up' && <CustomText style={styles.SliderText}>If your stack drops below <CustomText style={styles.MinimumValueText}>{minValue}{unit}</CustomText> of the table max buy-in, your stack will automatically be topped up to <CustomText style={styles.MaximumValueText}>{maxValue}{unit}</CustomText> of the table max buy-in</CustomText>}
        {sliderId === 'transfer-winnings' && <CustomText style={styles.TransferSliderText}>{`₹${convertNumberToCommasKLC(sliderValue)} chips will be removed from your current stack and will be credited to your wallet`}</CustomText>}
      </CustomView>
    )
  }
)
