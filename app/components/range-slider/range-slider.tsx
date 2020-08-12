import React, { useEffect, useRef, useState } from 'react'
import { Animated, Image, View } from 'react-native'
import debounce from 'lodash/debounce'

import { PanGestureHandler, State, TapGestureHandler } from 'react-native-gesture-handler'
import { RangeSliderProps } from './range-slider.props'
import { styles } from './range-slider.styles'
import { colors } from '../../theme'

const sliderThumb = require('./assets/thumb-slilder-gameplay.png')

export const RangeSlider: React.FunctionComponent<RangeSliderProps> = React.memo(props => {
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
    isDebounce = true
  } = props

  const _onSelectedRangeChange = isDebounce && !!onSelectedRangeChange
    ? debounce(onSelectedRangeChange, 150)
    : onSelectedRangeChange

  const _onValueChange = isDebounce && !!onValueChange
    ? debounce(onValueChange, 150)
    : onValueChange

  if (sliderMin >= sliderMax) {
    throw Error(`Maximum slider value (${sliderMax}) should be greater than minimum slider value (${sliderMin})`)
  }
  if (type === 'range' && valueMin >= valueMax) {
    throw Error(`Maximum range value (${valueMax}) should be greater than minimum range value (${valueMin})`)
  }
  if ((sliderMax - sliderMin) % step !== 0) {
    console.warn('Slider length should be divisible by step value (i.e. sliderMax - sliderMin) should be divisible by step)',)
  }

  const [snapStep, setSnapStep] = useState(1)
  const [maxRangeInterpolationConfig, setMaxRangeInterpolationConfig] = useState({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })
  const [minRangeInterpolationConfig, setMinRangeInterpolationConfig] = useState({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const animatedRangeMinX = useRef(new Animated.Value(0)).current
  const animatedRangeMinY = useRef(new Animated.Value(0)).current
  const animatedRangeMaxX = useRef(new Animated.Value(0)).current
  const animatedRangeMaxY = useRef(new Animated.Value(0)).current
  const containerSize = useRef(0)
  const maxAnimationValue = useRef(0)
  const pointToValueRatio = useRef(1)
  const currentOffsetMin = useRef(0)
  const currentOffsetMax = useRef(0)
  const minimumDifference = useRef(handleSize * 2)
  const currentValue = useRef(value)
  const currentMinValue = useRef(valueMin)
  const currentMaxValue = useRef(valueMax)
  const measureAllowed = useRef(true)
  const onLayoutCalled = useRef(false)
  const isGestureActive = useRef(false)
  const normalizeValue = useRef((value: number) => {
    return value < sliderMin ? sliderMin : value > sliderMax ? sliderMax : value
  }).current
  const normalizeCoordinate = useRef((value: number) => {
    return value < 0 ? 0 : value > maxAnimationValue.current ? maxAnimationValue.current : value
  }).current
  const getValueFromCoordinate = useRef((coordinate: number) => {
    return sliderMin + Math.round(normalizeCoordinate(coordinate) / pointToValueRatio.current)
  }).current

  const maxRangeGestureEventListener = useRef(({ nativeEvent: { translationX, translationY } }) => {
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
  }).current

  const minRangeGestureEventListener = useRef(({ nativeEvent: { translationX, translationY } }) => {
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
  }).current

  const onMaxRangeGestureEvent = useRef(
    Animated.event([{ nativeEvent: { translationX: animatedRangeMaxX, translationY: animatedRangeMaxY } }], {
      useNativeDriver: true,
      listener: maxRangeGestureEventListener,
    }),
  ).current
  const onMinRangeGestureEvent = useRef(
    Animated.event([{ nativeEvent: { translationX: animatedRangeMinX, translationY: animatedRangeMinY } }], {
      useNativeDriver: true,
      listener: minRangeGestureEventListener,
    }),
  ).current

  const onTapGestureEvent = ({ nativeEvent: { x, y, oldState } }) => {
    if (oldState === State.ACTIVE) {
      let newValue = currentValue.current
      let newMinValue = currentMinValue.current
      let newMaxValue = currentMaxValue.current

      if (horizontal) {
        if (
          type === 'value' ||
          Math.abs(currentOffsetMin.current - x) <= Math.abs(maxAnimationValue.current + currentOffsetMax.current - x)
        ) {
          currentOffsetMin.current = x
          animatedRangeMinX.setOffset(currentOffsetMin.current)

          const animationRangeMinValue =
            currentOffsetMin.current + minimumDifference.current - maxAnimationValue.current
          newMinValue = sliderMax - getValueFromCoordinate(currentOffsetMin.current)
          newValue = newMinValue
          setMaxRangeInterpolationConfig({
            inputRange: [animationRangeMinValue, 0],
            outputRange: [animationRangeMinValue, 0],
            extrapolate: 'clamp',
          })
        } else {
          currentOffsetMax.current = x - maxAnimationValue.current + handleSize * 2
          animatedRangeMaxX.setOffset(currentOffsetMax.current)
          const animationRangeMaxValue =
            maxAnimationValue.current - minimumDifference.current + currentOffsetMax.current
          newMaxValue = sliderMax - Math.abs(getValueFromCoordinate(currentOffsetMax.current))
          setMinRangeInterpolationConfig({
            inputRange: [0, animationRangeMaxValue],
            outputRange: [0, animationRangeMaxValue],
            extrapolate: 'clamp',
          })
        }
      } else {
        if (
          type === 'value' ||
          Math.abs(currentOffsetMin.current - y) <= Math.abs(maxAnimationValue.current + currentOffsetMax.current - y)
        ) {
          currentOffsetMin.current = y
          animatedRangeMinY.setOffset(currentOffsetMin.current)
          const animationRangeMinValue =
            currentOffsetMin.current + minimumDifference.current - maxAnimationValue.current
          newMinValue = sliderMax - getValueFromCoordinate(currentOffsetMin.current)
          newValue = newMinValue
          setMaxRangeInterpolationConfig({
            inputRange: [animationRangeMinValue, 0],
            outputRange: [animationRangeMinValue, 0],
            extrapolate: 'clamp',
          })
        } else {
          currentOffsetMax.current = y - maxAnimationValue.current + handleSize * 2
          animatedRangeMaxY.setOffset(currentOffsetMax.current)
          // const animationRangeMaxValue = (maxAnimationValue.current - minimumDifference.current) + (currentOffsetMax.current)
          const animationRangeMaxValue =
            snapStep * Math.round((maxAnimationValue.current + currentOffsetMax.current) / snapStep) -
            minimumDifference.current
          newMaxValue = sliderMax - getValueFromCoordinate(currentOffsetMax.current)
          setMinRangeInterpolationConfig({
            inputRange: [0, animationRangeMaxValue],
            outputRange: [0, animationRangeMaxValue],
            extrapolate: 'clamp',
          })
        }
      }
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

        if (currentOffsetMax.current < maxRangeInterpolationConfig.inputRange[0] - 1) {
          currentOffsetMax.current = maxRangeInterpolationConfig.inputRange[0] - 1
        } else if (currentOffsetMax.current > 0) {
          currentOffsetMax.current = 0
        }
        animatedRangeMaxX.setOffset(currentOffsetMax.current)
        animatedRangeMaxX.setValue(0)
      } else {
        currentOffsetMax.current += translationY
        if (currentOffsetMax.current < maxRangeInterpolationConfig.inputRange[0] - 1) {
          currentOffsetMax.current = maxRangeInterpolationConfig.inputRange[0] - 1
        } else if (currentOffsetMax.current > 0) {
          currentOffsetMax.current = 0
        }
        animatedRangeMaxY.setOffset(currentOffsetMax.current)
        animatedRangeMaxY.setValue(0)
      }

      const animationRangeMaxValue =
        snapStep * Math.round((maxAnimationValue.current + currentOffsetMax.current) / snapStep) -
        minimumDifference.current
      setMinRangeInterpolationConfig({
        inputRange: [0, animationRangeMaxValue <= 0 ? 1 : animationRangeMaxValue],
        outputRange: [0, animationRangeMaxValue <= 0 ? 1 : animationRangeMaxValue],
        extrapolate: 'clamp',
      })
    } else {
      isGestureActive.current = true
    }
  }

  const onMinRangeGestureStateChange = ({ nativeEvent: { oldState, translationX, translationY } }) => {
    if (oldState === State.ACTIVE) {
      isGestureActive.current = false
      if (horizontal) {
        currentOffsetMin.current += translationX
        if (currentOffsetMin.current > minRangeInterpolationConfig.inputRange[1] + 1) {
          currentOffsetMin.current = minRangeInterpolationConfig.inputRange[1] + 1
        } else if (currentOffsetMin.current < 0) {
          currentOffsetMin.current = 0
        }
        animatedRangeMinX.setOffset(currentOffsetMin.current)
        animatedRangeMinX.setValue(0)
      } else {
        currentOffsetMin.current += translationY
        if (currentOffsetMin.current > minRangeInterpolationConfig.inputRange[1] + 1) {
          currentOffsetMin.current = minRangeInterpolationConfig.inputRange[1] + 1
        } else if (currentOffsetMin.current < 0) {
          currentOffsetMin.current = 0
        }
        animatedRangeMinY.setOffset(currentOffsetMin.current)
        animatedRangeMinY.setValue(0)
      }
      const animationRangeMinValue =
        snapStep * Math.round((currentOffsetMin.current - maxAnimationValue.current) / snapStep) +
        minimumDifference.current
      setMaxRangeInterpolationConfig({
        inputRange: [animationRangeMinValue >= 0 ? -1 : animationRangeMinValue, 0],
        outputRange: [animationRangeMinValue >= 0 ? -1 : animationRangeMinValue, 0],
        extrapolate: 'clamp',
      })
    } else {
      isGestureActive.current = true
    }
  }

  useEffect(() => {
    currentOffsetMax.current =
      Math.round((valueMax - sliderMin) * pointToValueRatio.current) - maxAnimationValue.current
    horizontal
      ? animatedRangeMaxX.setOffset(currentOffsetMax.current)
      : animatedRangeMaxY.setOffset(currentOffsetMax.current)
  }, [maxRangeInterpolationConfig])

  useEffect(() => {
    currentOffsetMin.current = Math.round((valueMin - sliderMin) * pointToValueRatio.current)
    horizontal
      ? animatedRangeMinX.setOffset(currentOffsetMin.current)
      : animatedRangeMinY.setOffset(currentOffsetMin.current)
  }, [minRangeInterpolationConfig])

  useEffect(() => {
    if (snapStep > minimumDifference.current) minimumDifference.current = snapStep
  }, [snapStep])

  useEffect(() => {
    if (!isGestureActive.current) {
      currentMinValue.current = valueMin
      currentOffsetMin.current = Math.round(valueMin * pointToValueRatio.current)
      horizontal
        ? animatedRangeMinX.setOffset(currentOffsetMin.current)
        : animatedRangeMinY.setOffset(currentOffsetMin.current)
    }
    const animationRangeMinValue =
      snapStep * Math.round((currentOffsetMin.current - maxAnimationValue.current) / snapStep) +
      minimumDifference.current
    setMaxRangeInterpolationConfig({
      inputRange: [animationRangeMinValue >= 0 ? -1 : animationRangeMinValue, 0],
      outputRange: [animationRangeMinValue >= 0 ? -1 : animationRangeMinValue, 0],
      extrapolate: 'clamp',
    })
  }, [valueMin])

  useEffect(() => {
    if (!isGestureActive.current) {
      currentMaxValue.current = valueMax
      currentOffsetMax.current =
        Math.round((valueMax - sliderMin) * pointToValueRatio.current) - maxAnimationValue.current
      horizontal
        ? animatedRangeMaxX.setOffset(currentOffsetMax.current)
        : animatedRangeMaxY.setOffset(currentOffsetMax.current)

      const animationRangeMaxValue =
        snapStep * Math.round((maxAnimationValue.current + currentOffsetMax.current) / snapStep) -
        minimumDifference.current
      setMinRangeInterpolationConfig({
        inputRange: [0, animationRangeMaxValue <= 0 ? 1 : animationRangeMaxValue],
        outputRange: [0, animationRangeMaxValue <= 0 ? 1 : animationRangeMaxValue],
        extrapolate: 'clamp',
      })
    }
  }, [valueMax])

  useEffect(() => {
    const updatedValue = normalizeValue(value)
    animatedRangeMinX.setOffset((updatedValue - sliderMin) * (maxAnimationValue.current / (sliderMax - sliderMin)))
  }, [value])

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
        setMinRangeInterpolationConfig({
          inputRange: [0, animationRangeMaxValue < 1 ? 1 : animationRangeMaxValue],
          outputRange: [0, animationRangeMaxValue < 1 ? 1 : animationRangeMaxValue],
          extrapolate: 'clamp',
        })
        const animationRangeMinValue = currentOffsetMin.current - maxAnimationValue.current + snapStep
        setMaxRangeInterpolationConfig({
          inputRange: [animationRangeMinValue > -1 ? -1 : animationRangeMinValue, 0],
          outputRange: [animationRangeMinValue > -1 ? -1 : animationRangeMinValue, 0],
          extrapolate: 'clamp',
        })
      } else {
        setMinRangeInterpolationConfig({
          inputRange: [0, maxAnimationValue.current],
          outputRange: [0, maxAnimationValue.current],
          extrapolate: 'clamp',
        })
      }
    },
  ).current
  return (
    <View
      style={[styles.Wrapper, containerStyle, { flexDirection: horizontal ? 'row' : 'column' }]}
      onLayout={onLayout}
    >
      <View
        style={{
          position: 'absolute',
          alignSelf: 'center',
          width: horizontal ? containerSize.current : barWidth,
          height: horizontal ? barWidth : containerSize.current,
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
                        ? Animated.subtract(
                          Animated.subtract(
                            Animated.add(animatedRangeMinX, snapStep / 2),
                            Animated.modulo(Animated.add(animatedRangeMinX, snapStep / 2), snapStep),
                          ).interpolate(minRangeInterpolationConfig as Animated.InterpolationConfigType),
                          maxAnimationValue.current + handleSize * 2,
                        )
                        : 0,
                    },
                    {
                      translateY: horizontal
                        ? 0
                        : Animated.subtract(
                          Animated.subtract(
                            Animated.add(animatedRangeMinY, snapStep / 2),
                            Animated.modulo(Animated.add(animatedRangeMinY, snapStep / 2), snapStep),
                          ).interpolate(minRangeInterpolationConfig as Animated.InterpolationConfigType),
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
                          ? Animated.add(
                            Animated.subtract(
                              Animated.add(animatedRangeMaxX, snapStep / 2),
                              Animated.modulo(Animated.add(animatedRangeMaxX, snapStep / 2), snapStep),
                            ).interpolate(maxRangeInterpolationConfig as Animated.InterpolationConfigType),
                            maxAnimationValue.current,
                          )
                          : 0,
                      },
                      {
                        translateY: horizontal
                          ? 0
                          : Animated.add(
                            Animated.subtract(
                              Animated.add(animatedRangeMaxY, snapStep / 2),
                              Animated.modulo(Animated.add(animatedRangeMaxY, snapStep / 2), snapStep),
                            ).interpolate(maxRangeInterpolationConfig as Animated.InterpolationConfigType),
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
                  ? Animated.subtract(
                    Animated.add(animatedRangeMinX, snapStep / 2),
                    Animated.modulo(Animated.add(animatedRangeMinX, snapStep / 2), snapStep),
                  ).interpolate(minRangeInterpolationConfig as Animated.InterpolationConfigType)
                  : 0,
              },
              {
                translateY: horizontal
                  ? 0
                  : Animated.subtract(
                    Animated.add(animatedRangeMinY, snapStep / 2),
                    Animated.modulo(Animated.add(animatedRangeMinY, snapStep / 2), snapStep),
                  ).interpolate(minRangeInterpolationConfig as Animated.InterpolationConfigType),
              },
            ],
          }}
        >
          {handleType === 'image' ? (
            <Image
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
                    ? Animated.subtract(
                      Animated.add(animatedRangeMaxX, snapStep / 2),
                      Animated.modulo(Animated.add(animatedRangeMaxX, snapStep / 2), snapStep),
                    ).interpolate(maxRangeInterpolationConfig as Animated.InterpolationConfigType)
                    : 0,
                },
                {
                  translateY: horizontal
                    ? 0
                    : Animated.subtract(
                      Animated.add(animatedRangeMaxY, snapStep / 2),
                      Animated.modulo(Animated.add(animatedRangeMaxY, snapStep / 2), snapStep),
                    ).interpolate(maxRangeInterpolationConfig as Animated.InterpolationConfigType),
                },
              ],
            }}
          >
            {handleType === 'image' ? (
              <Image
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
