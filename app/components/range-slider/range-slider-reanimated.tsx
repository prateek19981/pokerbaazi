import React, { useCallback, useEffect, useRef, useState } from 'react'
import { View } from 'react-native'
import debounce from 'lodash/debounce'
import Animated, {
  Extrapolate,
  add,
  interpolate,
  modulo,
  sub,
  event,
  block,
  set,
  call,
  cond,
  eq,
} from 'react-native-reanimated'

import { PanGestureHandler, State, TapGestureHandler } from 'react-native-gesture-handler'
import { RangeSliderProps } from './range-slider.props'
import { styles } from './range-slider.styles'
import { colors } from '@theme'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'

const sliderThumb = images['image_thumb_slilder_gameplay']

export const RangeSliderReanimated: React.FunctionComponent<RangeSliderProps> = React.memo(props => {
  const {
    type = 'value',
    horizontal = false,
    activeColor = colors.palette.blue,
    inActiveColor = colors.palette.darkGrey,
    value = 0,
    handleType = 'image',
    handleSize = 10,
    sliderMax = 10,
    sliderMin = 0,
    valueMin = 1,
    valueMax = 4,
    barWidth = 5,
    containerStyle,
    handleImage = sliderThumb,
    handleImageRangeMin,
    handleImageRangeMax,
    snapping = true,
    step,
    onValueChange,
    onSelectedRangeChange,
    isDebounce = true,
  } = props

  const _onSelectedRangeChange =
    isDebounce && !!onSelectedRangeChange ? debounce(onSelectedRangeChange, 150) : onSelectedRangeChange

  const _onValueChange = isDebounce && !!onValueChange ? debounce(onValueChange, 150) : onValueChange

  if (sliderMin >= sliderMax) {
    throw Error(`Maximum slider value (${sliderMax}) should be greater than minimum slider value (${sliderMin})`)
  }
  if (type === 'range' && valueMin >= valueMax) {
    throw Error(`Maximum range value (${valueMax}) should be greater than minimum range value (${valueMin})`)
  }
  if ((sliderMax - sliderMin) % step !== 0) {
    console.warn('Slider length should be divisible by step value (i.e. sliderMax - sliderMin) should be divisible by step)')
  }

  const [snapStep, setSnapStep] = useState(1)
  const [minSliderMaxOffset, setMinSliderMaxOffset] = useState(1)
  const [maxSliderMinOffset, setMaxSliderMinOffset] = useState(-1)

  const animatedRangeMinX = useRef(new Animated.Value(0)).current
  const animatedRangeMinY = useRef(new Animated.Value(0)).current
  const animatedMinOffset = useRef(new Animated.Value(0)).current

  const animatedRangeMaxX = useRef(new Animated.Value(0)).current
  const animatedRangeMaxY = useRef(new Animated.Value(0)).current
  const animatedMaxOffset = useRef(new Animated.Value(0)).current

  const containerSize = useRef(0)
  const maxAnimationValue = useRef(0)
  const pointToValueRatio = useRef(1)
  const currentOffsetMin = useRef(0)
  const currentOffsetMax = useRef(0)
  const minimumDifference = useRef(handleSize)
  const currentValue = useRef(value)
  const currentMinValue = useRef(valueMin)
  const currentMaxValue = useRef(valueMax)
  const measureAllowed = useRef(true)
  const onLayoutCalled = useRef(false)
  const isGestureActive = useRef(false)

  const normalizeValue = useCallback((value: number) => {
    return value < sliderMin ? sliderMin : value > sliderMax ? sliderMax : value
  }, [sliderMax, sliderMin])
  const normalizeCoordinate = (value: number) => {
    return value < 0 ? 0 : value > maxAnimationValue.current ? maxAnimationValue.current : value
  }
  const getValueFromCoordinate = (coordinate: number) => {
    return sliderMin + Math.round(normalizeCoordinate(coordinate) / pointToValueRatio.current)
  }
  const snapCoordinateValue = (coordinate: number) => {
    return snapStep * Math.round(coordinate / snapStep)
  }

  const maxRangeGestureEventListener = useRef(([translationX, translationY]) => {
    if (isGestureActive.current) {
      if (type === 'range') {
        const newMaxValue =
          sliderMax -
          (horizontal
            ? normalizeValue(getValueFromCoordinate(-(currentOffsetMax.current + translationX)))
            : normalizeValue(getValueFromCoordinate(-(currentOffsetMax.current + translationY))))
        if (newMaxValue !== currentMaxValue.current && newMaxValue > currentMinValue.current) {
          currentMaxValue.current = newMaxValue
          _onSelectedRangeChange &&
            _onSelectedRangeChange({
              minimum: currentMinValue.current,
              maximum: currentMaxValue.current,
            })
        }
      }
    }
  }).current

  const minRangeGestureEventListener = useRef(([translationX, translationY]) => {
    if (isGestureActive.current) {
      if (type === 'range') {
        const newMinValue = horizontal
          ? normalizeValue(getValueFromCoordinate(currentOffsetMin.current + translationX))
          : normalizeValue(getValueFromCoordinate(currentOffsetMin.current + translationY))
        if (newMinValue !== currentMinValue.current && newMinValue < currentMaxValue.current) {
          currentMinValue.current = newMinValue
          _onSelectedRangeChange &&
            _onSelectedRangeChange({
              minimum: currentMinValue.current,
              maximum: currentMaxValue.current,
            })
        }
      } else {
        const newValue =
          sliderMax -
          (horizontal
            ? normalizeValue(getValueFromCoordinate(currentOffsetMin.current + translationX))
            : normalizeValue(getValueFromCoordinate(currentOffsetMin.current + translationY)))
        if (newValue !== currentValue.current) {
          currentValue.current = step * Math.round(newValue / step)
          _onValueChange && _onValueChange(horizontal ? sliderMax - currentValue.current : currentValue.current)
        }
      }
    }
  }).current

  const onMaxRangeGestureEvent = useRef(
    event(
      [
        {
          nativeEvent: ({ translationX, translationY, state }) =>
            block([
              cond(
                eq(state, State.ACTIVE),
                [
                  set(animatedRangeMaxX, translationX),
                  set(animatedRangeMaxY, translationY),
                  call([animatedRangeMaxX, animatedRangeMaxY], maxRangeGestureEventListener),
                ],
                [set(animatedRangeMaxX, 0), set(animatedRangeMaxY, 0)],
              ),
            ]),
        },
      ],
      {
        useNativeDriver: true,
      },
    ),
  ).current
  const onMinRangeGestureEvent = useRef(
    event(
      [
        {
          nativeEvent: ({ translationX, translationY, state }) =>
            block([
              cond(
                eq(state, State.ACTIVE),
                [
                  set(animatedRangeMinX, translationX),
                  set(animatedRangeMinY, translationY),
                  call([animatedRangeMinX, animatedRangeMinY], minRangeGestureEventListener),
                ],
                [set(animatedRangeMinX, 0), set(animatedRangeMinY, 0)],
              ),
            ]),
        },
      ],
      {
        useNativeDriver: true,
      },
    ),
  ).current

  const onTapGestureEvent = ({ nativeEvent: { x, y, oldState } }) => {
    if (oldState === State.ACTIVE && type === 'value') {
      let newValue = currentValue.current
      let newMinValue = currentMinValue.current
      let newMaxValue = currentMaxValue.current

      if (horizontal) {
        if (
          type === 'value' ||
          Math.abs(currentOffsetMin.current - x) <= Math.abs(maxAnimationValue.current + currentOffsetMax.current - x)
        ) {
          currentOffsetMin.current = snapCoordinateValue(x)
          animatedMinOffset.setValue(currentOffsetMin.current as any)
          const animationRangeMinValue =
            currentOffsetMin.current + minimumDifference.current - maxAnimationValue.current
          newMinValue = sliderMax - getValueFromCoordinate(currentOffsetMin.current)
          newValue = newMinValue
          setMaxSliderMinOffset(animationRangeMinValue)
        } else {
          currentOffsetMax.current = snapCoordinateValue(x - maxAnimationValue.current + handleSize * 2)
          animatedMaxOffset.setValue(currentOffsetMax.current as any)
          const animationRangeMaxValue =
            maxAnimationValue.current - minimumDifference.current + currentOffsetMax.current
          newMaxValue = sliderMax - Math.abs(getValueFromCoordinate(currentOffsetMax.current))
          setMinSliderMaxOffset(animationRangeMaxValue)
        }
      } else {
        if (
          type === 'value' ||
          Math.abs(currentOffsetMin.current - y) <= Math.abs(maxAnimationValue.current + currentOffsetMax.current - y)
        ) {
          currentOffsetMin.current = snapCoordinateValue(y)
          animatedMinOffset.setValue(currentOffsetMin.current as any)
          const animationRangeMinValue =
            currentOffsetMin.current + minimumDifference.current - maxAnimationValue.current
          newMinValue = sliderMax - getValueFromCoordinate(currentOffsetMin.current)
          newValue = newMinValue
          setMaxSliderMinOffset(animationRangeMinValue)
        } else {
          currentOffsetMax.current = snapCoordinateValue(y - maxAnimationValue.current + handleSize * 2)
          animatedMaxOffset.setValue(currentOffsetMax.current as any)
          const animationRangeMaxValue =
            snapStep * Math.round((maxAnimationValue.current + currentOffsetMax.current) / snapStep) -
            minimumDifference.current
          newMaxValue = sliderMax - getValueFromCoordinate(currentOffsetMax.current)
          setMinSliderMaxOffset(newMaxValue)
        }
      }
      // @ts-ignore
      if (type === 'range') {
        if (
          (newMinValue !== currentMinValue.current && newMinValue < currentMaxValue.current) ||
          (newMaxValue !== currentMaxValue.current && newMaxValue > currentMinValue.current)
        ) {
          currentMinValue.current = newMinValue
          currentMaxValue.current = newMaxValue
          _onSelectedRangeChange &&
            _onSelectedRangeChange({
              minimum: currentMinValue.current,
              maximum: currentMaxValue.current,
            })
        }
      } else {
        if (newValue !== currentValue.current) {
          currentValue.current = step * Math.round(newValue / step)
          _onValueChange && _onValueChange(horizontal ? sliderMax - currentValue.current : currentValue.current)
        }
      }
    }
  }
  const onMaxRangeGestureStateChange = ({ nativeEvent: { oldState, translationX, translationY } }) => {
    if (oldState === State.ACTIVE) {
      isGestureActive.current = false
      if (horizontal) {
        currentOffsetMax.current += translationX
      } else {
        currentOffsetMax.current += translationY
      }

      currentOffsetMax.current = snapCoordinateValue(currentOffsetMax.current)

      if (currentOffsetMax.current < maxSliderMinOffset) {
        currentOffsetMax.current = maxSliderMinOffset
      } else if (currentOffsetMax.current > 0) {
        currentOffsetMax.current = 0
      }
      animatedMaxOffset.setValue(currentOffsetMax.current as any)
      const animationRangeMaxValue = maxAnimationValue.current + currentOffsetMax.current - minimumDifference.current
      setMinSliderMaxOffset(animationRangeMaxValue)
    } else {
      isGestureActive.current = true
    }
  }

  const onMinRangeGestureStateChange = ({ nativeEvent: { oldState, translationX, translationY } }) => {
    if (oldState === State.ACTIVE) {
      isGestureActive.current = false
      if (horizontal) {
        currentOffsetMin.current += translationX
      } else {
        currentOffsetMin.current += translationY
      }
      currentOffsetMin.current = snapCoordinateValue(currentOffsetMin.current)

      if (currentOffsetMin.current > minSliderMaxOffset) {
        currentOffsetMin.current = minSliderMaxOffset
      } else if (currentOffsetMin.current < 0) {
        currentOffsetMin.current = 0
      }
      animatedMinOffset.setValue(currentOffsetMin.current as any)

      const animationRangeMinValue = -maxAnimationValue.current + currentOffsetMin.current + minimumDifference.current
      setMaxSliderMinOffset(animationRangeMinValue)
    } else {
      isGestureActive.current = true
    }
  }

  useEffect(() => {
    currentOffsetMax.current =
      Math.round((currentMaxValue.current - sliderMin) * pointToValueRatio.current) - maxAnimationValue.current
    animatedMaxOffset.setValue(currentOffsetMax.current as any)
  }, [animatedMaxOffset, maxSliderMinOffset, sliderMin])

  useEffect(() => {
    currentOffsetMin.current = Math.round((currentMinValue.current - sliderMin) * pointToValueRatio.current)
    animatedMinOffset.setValue(currentOffsetMin.current as any)
  }, [animatedMinOffset, minSliderMaxOffset, sliderMin])

  Animated.useCode(
    () => [set(animatedRangeMinX, 0), set(animatedRangeMinY, 0), set(animatedRangeMaxX, 0), set(animatedRangeMaxY, 0)],
    [minSliderMaxOffset, maxSliderMinOffset],
  )
  useEffect(() => {
    minimumDifference.current = Math.ceil(minimumDifference.current / snapStep) * snapStep
  }, [snapStep])

  useEffect(() => {
    if (!isGestureActive.current) {
      currentMinValue.current = valueMin
      currentOffsetMin.current = Math.round(valueMin * pointToValueRatio.current)

      const animationRangeMinValue = -maxAnimationValue.current + currentOffsetMin.current + minimumDifference.current
      setMaxSliderMinOffset(animationRangeMinValue)
    }
  }, [valueMin])

  useEffect(() => {
    if (!isGestureActive.current) {
      currentMaxValue.current = valueMax
      currentOffsetMax.current =
        Math.round((valueMax - sliderMin) * pointToValueRatio.current) - maxAnimationValue.current
      const animationRangeMaxValue = maxAnimationValue.current + currentOffsetMax.current - minimumDifference.current
      setMinSliderMaxOffset(animationRangeMaxValue)
    }
  }, [sliderMin, valueMax])

  useEffect(() => {
    const updatedValue = normalizeValue(value)
    currentOffsetMin.current = (updatedValue - sliderMin) * (maxAnimationValue.current / (sliderMax - sliderMin))
    animatedMinOffset.setValue(currentOffsetMin.current as any)
  }, [animatedMinOffset, normalizeValue, sliderMax, sliderMin, value])

  const onLayout = useRef(
    ({
      nativeEvent: {
        layout: { height, width },
      },
    }) => {
      if (height === 0 || width === 0) return
      onLayoutCalled.current = true
      measureAllowed.current = false
      containerSize.current = horizontal ? width : height
      maxAnimationValue.current = containerSize.current - handleSize * 2
      pointToValueRatio.current = maxAnimationValue.current / (sliderMax - sliderMin)
      if (snapping) setSnapStep(step * pointToValueRatio.current)
      if (type === 'range') {
        currentOffsetMin.current = Math.round((valueMin - sliderMin) * pointToValueRatio.current)
        currentOffsetMax.current = Math.round((valueMax - sliderMin) * pointToValueRatio.current)

        const animationRangeMaxValue = currentOffsetMax.current - handleSize * 2
        setMinSliderMaxOffset(animationRangeMaxValue)
        const animationRangeMinValue = currentOffsetMin.current - maxAnimationValue.current + snapStep
        setMaxSliderMinOffset(animationRangeMinValue)
      } else {
        setMinSliderMaxOffset(maxAnimationValue.current)
      }
    },
  ).current

  const minRangeInterpolationConfig = {
    inputRange: [0, minSliderMaxOffset < 0.1 ? 0.1 : minSliderMaxOffset],
    outputRange: [0, minSliderMaxOffset < 0.1 ? 0.1 : minSliderMaxOffset],
    extrapolate: Extrapolate.CLAMP,
  }
  const maxRangeInterpolationConfig = {
    inputRange: [maxSliderMinOffset > -0.1 ? -0.1 : maxSliderMinOffset, 0],
    outputRange: [maxSliderMinOffset > -0.1 ? -0.1 : maxSliderMinOffset, 0],
    extrapolate: Extrapolate.CLAMP,
  }

  return (
    <View
      style={[styles.Container, containerStyle, { flexDirection: horizontal ? 'row' : 'column' }]}
      onLayout={onLayout}
    >
      <View
        style={{
          position: 'absolute',
          alignSelf: 'center',
          width: horizontal ? '100%' : barWidth,
          height: horizontal ? barWidth : '100%',
        }}
      >
        <View
          style={{
            flex: 1,
            overflow: 'hidden',
            backgroundColor: activeColor,
            borderRadius: barWidth / 2,
            marginHorizontal: horizontal ? handleSize : 0,
            marginVertical: horizontal ? 0 : handleSize,
          }}
        >
          <TapGestureHandler onHandlerStateChange={onTapGestureEvent}>
            <Animated.View style={{ flex: 1 }}>
              <Animated.View
                style={{
                  position: 'absolute',
                  height: horizontal ? barWidth : containerSize.current,
                  width: horizontal ? containerSize.current : barWidth,
                  backgroundColor: inActiveColor,
                  transform: [
                    {
                      translateX: horizontal
                        ? sub(
                          interpolate(
                            sub(
                              add(add(animatedRangeMinX, animatedMinOffset), snapStep / 2),
                              modulo(add(add(animatedRangeMinX, animatedMinOffset), snapStep / 2), snapStep),
                            ),
                            minRangeInterpolationConfig,
                          ),
                          maxAnimationValue.current + handleSize * 2,
                        )
                        : 0,
                    },
                    {
                      translateY: horizontal
                        ? 0
                        : sub(
                          interpolate(
                            sub(
                              add(add(animatedRangeMinY, animatedMinOffset), snapStep / 2),
                              modulo(add(add(animatedRangeMinY, animatedMinOffset), snapStep / 2), snapStep),
                            ),
                            minRangeInterpolationConfig,
                          ),
                          maxAnimationValue.current + handleSize * 2,
                        ),
                    },
                  ],
                }}
              />
              {type === 'range' ? (
                <Animated.View
                  style={{
                    position: 'absolute',
                    height: horizontal ? barWidth : containerSize.current,
                    width: horizontal ? containerSize.current : barWidth,
                    backgroundColor: inActiveColor,
                    transform: [
                      {
                        translateX: horizontal
                          ? add(
                            interpolate(
                              sub(
                                add(add(animatedRangeMaxX, animatedMaxOffset), snapStep / 2),
                                modulo(add(add(animatedRangeMaxX, animatedMaxOffset), snapStep / 2), snapStep),
                              ),
                              maxRangeInterpolationConfig,
                            ),
                            maxAnimationValue.current,
                          )
                          : 0,
                      },
                      {
                        translateY: horizontal
                          ? 0
                          : add(
                            interpolate(
                              sub(
                                add(add(animatedRangeMaxY, animatedMaxOffset), snapStep / 2),
                                modulo(add(add(animatedRangeMaxY, animatedMaxOffset), snapStep / 2), snapStep),
                              ),
                              maxRangeInterpolationConfig,
                            ),
                            maxAnimationValue.current,
                          ),
                      },
                    ],
                  }}
                />
              ) : null}
            </Animated.View>
          </TapGestureHandler>
        </View>
      </View>
      <PanGestureHandler onGestureEvent={onMinRangeGestureEvent} onHandlerStateChange={onMinRangeGestureStateChange}>
        <Animated.View
          style={{
            transform: [
              {
                translateX: horizontal
                  ? interpolate(
                    sub(
                      add(add(animatedRangeMinX, animatedMinOffset), snapStep / 2),
                      modulo(Animated.add(add(animatedRangeMinX, animatedMinOffset), snapStep / 2), snapStep),
                    ),
                    minRangeInterpolationConfig,
                  )
                  : 0,
              },
              {
                translateY: horizontal
                  ? 0
                  : interpolate(
                    sub(
                      add(add(animatedRangeMinY, animatedMinOffset), snapStep / 2),
                      modulo(Animated.add(add(animatedRangeMinY, animatedMinOffset), snapStep / 2), snapStep),
                    ),
                    minRangeInterpolationConfig,
                  ),
              },
            ],
          }}
        >
          {handleType === 'image' ? (
            <CustomImage
              source={(horizontal ? handleImageRangeMax : handleImageRangeMin) || handleImage}
              style={{ height: handleSize * 2, width: handleSize * 2 }}
            />
          ) : (
            <View
              style={{
                backgroundColor: activeColor,
                borderRadius: handleSize,
                height: handleSize * 2,
                width: handleSize * 2,
              }}
            />
          )}
        </Animated.View>
      </PanGestureHandler>
      {type === 'range' ? (
        <PanGestureHandler onGestureEvent={onMaxRangeGestureEvent} onHandlerStateChange={onMaxRangeGestureStateChange}>
          <Animated.View
            style={{
              transform: [
                {
                  translateX: horizontal
                    ? interpolate(
                      sub(
                        add(add(animatedRangeMaxX, animatedMaxOffset), snapStep / 2),
                        modulo(add(add(animatedRangeMaxX, animatedMaxOffset), snapStep / 2), snapStep),
                      ),
                      maxRangeInterpolationConfig,
                    )
                    : 0,
                },
                {
                  translateY: horizontal
                    ? 0
                    : interpolate(
                      sub(
                        add(add(animatedRangeMaxY, animatedMaxOffset), snapStep / 2),
                        modulo(add(add(animatedRangeMaxY, animatedMaxOffset), snapStep / 2), snapStep),
                      ),
                      maxRangeInterpolationConfig,
                    ),
                },
              ],
            }}
          >
            {handleType === 'image' ? (
              <CustomImage
                source={(horizontal ? handleImageRangeMax : handleImageRangeMin) || handleImage}
                style={{ height: handleSize * 2, width: handleSize * 2 }}
              />
            ) : (
              <View
                style={{
                  backgroundColor: activeColor,
                  borderRadius: handleSize,
                  height: handleSize * 2,
                  width: handleSize * 2,
                }}
              />
            )}
          </Animated.View>
        </PanGestureHandler>
      ) : null}
    </View>
  )
})
