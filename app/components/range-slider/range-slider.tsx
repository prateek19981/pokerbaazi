import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import debounce from 'lodash/debounce'

import { isNumber, images, PanGestureHandler, State, TapGestureHandler } from '@utils'
import { colors } from '@theme'
import { ErrorHandler, Logger } from '@services'

import { CustomImage } from '../custom-native-components'

import { RangeSliderAnimatedProps } from './range-slider.props'
import { styles } from './range-slider.styles'

const GESTURE_INACTIVE_STATES = [State.UNDETERMINED, State.CANCELLED, State.FAILED, State.END]

const normalizeSliderMax = (min:number, max:number, step:number) => {
  const normalisedValue = min + Math.ceil((max - min) / step) * step
  return normalisedValue > max ? max : normalisedValue
}

export const RangeSliderAnimated = React.memo(
  forwardRef((props: RangeSliderAnimatedProps, ref) => {
    const {
      type = 'value',
      horizontal = false,
      activeColor = colors.palette.blue,
      inActiveColor = colors.palette.darkGrey,
      handleType = 'image',
      handleSize = 10,
      barWidth = 5,
      sliderMin = 0,
      sliderMax = 100,
      value = sliderMin,
      valueMin = sliderMin,
      valueMax = sliderMax,
      containerStyle,
      handleImage = images['image_thumb_slider_gameplay'],
      handleImageRangeMin,
      handleImageRangeMax,
      snapping = true,
      step = 1,
      onValueChange,
      onSelectedRangeChange,
      debounceDelay,
      disabled = false
    } = props

    const [_disabled, setDisabled] = useState(disabled)
    const _step = useRef(1)
    const _sliderMin = useRef(0)
    const _sliderMax = useRef(1)

    const _onSelectedRangeChange = debounceDelay && !!onSelectedRangeChange ? debounce(onSelectedRangeChange, debounceDelay) : onSelectedRangeChange

    const _onValueChange = debounceDelay && !!onValueChange ? debounce(onValueChange, debounceDelay) : onValueChange

    const _roundDigits = Math.floor(step) === step ? 0 : (step?.toString()?.split('.')[1]?.length || 1)
    if (sliderMin > sliderMax) {
      ErrorHandler.log(`Maximum slider value (${sliderMax}) should be greater than minimum slider value (${sliderMin})`)
    }
    if (type === 'range' && valueMin >= valueMax) {
      ErrorHandler.log(`Maximum range value (${valueMax}) should be greater than minimum range value (${valueMin})`)
    }
    if (((_sliderMax.current - _sliderMin.current) * 100) % (_step.current * 100) !== 0) {
      // Logger.warn(
      //   `Slider length should be divisible by step value (i.e. sliderMax (${sliderMax}) - sliderMin(${sliderMin}) should be divisible by step(${step})`,
      // )
    }

    const [snapStep, setSnapStep] = useState(1)
    const [minSliderMaxOffset, setMinSliderMaxOffset] = useState(1)
    const [maxSliderMinOffset, setMaxSliderMinOffset] = useState(-1)

    const animatedRangeMinX = useRef(new Animated.Value(0)).current
    const animatedRangeMinY = useRef(new Animated.Value(0)).current
    const animatedRangeMaxX = useRef(new Animated.Value(0)).current
    const animatedRangeMaxY = useRef(new Animated.Value(0)).current

    const containerSize = useRef(0)
    const maxAnimationValue = useRef(1)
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

    const normalizeValue = (value: number) => {
      return value < _sliderMin.current ? _sliderMin.current : value > _sliderMax.current ? _sliderMax.current : value
    }
    const normalizeCoordinate = (value: number) => {
      return value < 0 ? 0 : value > maxAnimationValue.current ? maxAnimationValue.current : value
    }
    const getValueFromCoordinate = useCallback((coordinate: number) => {
      return _sliderMin.current + normalizeCoordinate(coordinate) / pointToValueRatio.current
    }, [])
    const snapCoordinateValue = (coordinate: number) => {
      return snapStep * Math.round(coordinate / snapStep)
    }

    const maxRangeGestureEventListener = useRef(({ nativeEvent: { translationX, translationY } }) => {
      if (isGestureActive.current) {
        if (type === 'range') {
          const newMaxValue =
            _sliderMax.current -
            (horizontal
              ? normalizeValue(getValueFromCoordinate(-(currentOffsetMax.current + translationX)))
              : normalizeValue(getValueFromCoordinate(-(currentOffsetMax.current + translationY))))
          if (newMaxValue !== currentMaxValue.current && newMaxValue > currentMinValue.current) {
            currentMaxValue.current = newMaxValue
            _onSelectedRangeChange?.({
              minimum: +currentMinValue.current.toFixed(_roundDigits),
              maximum: +currentMaxValue.current.toFixed(_roundDigits),
            })
          }
        }
      }
    }).current

    const minRangeGestureEventListener = useCallback(
      ({ nativeEvent: { translationX, translationY } }) => {
        if (isGestureActive.current) {
          if (type === 'range') {
            const newMinValue = horizontal
              ? normalizeValue(getValueFromCoordinate(currentOffsetMin.current + translationX))
              : normalizeValue(getValueFromCoordinate(currentOffsetMin.current + translationY))
            if (newMinValue !== currentMinValue.current && newMinValue < currentMaxValue.current) {
              currentMinValue.current = newMinValue
              _onSelectedRangeChange?.({
                minimum: +currentMinValue.current.toFixed(_roundDigits),
                maximum: +currentMaxValue.current.toFixed(_roundDigits),
              })
            }
          } else {
            const newValue = _sliderMax.current - normalizeValue(getValueFromCoordinate(currentOffsetMin.current + (horizontal ? translationX : translationY)))
            if (newValue !== currentValue.current) {
              currentValue.current = _step.current * Math.round(newValue / _step.current)
              _onValueChange?.(
                +(horizontal
                  ? Math.max(_sliderMin.current, _sliderMax.current - currentValue.current)
                  : Math.min(_sliderMax.current, _sliderMin.current + currentValue.current)
                ).toFixed(_roundDigits),
              )
            }
          }
        }
      },
      [type, horizontal, getValueFromCoordinate, _onSelectedRangeChange, _roundDigits, _onValueChange]
    )

    const onMaxRangeGestureEvent = useMemo(() => (
      Animated.event([{ nativeEvent: { translationX: animatedRangeMaxX, translationY: animatedRangeMaxY } }], {
        useNativeDriver: true,
        listener: maxRangeGestureEventListener,
      })
    ), [minRangeGestureEventListener])

    const onMinRangeGestureEvent = useMemo(() => (
      Animated.event([{ nativeEvent: { translationX: animatedRangeMinX, translationY: animatedRangeMinY } }], {
        useNativeDriver: true,
        listener: minRangeGestureEventListener,
      })
    ), [minRangeGestureEventListener])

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
            currentOffsetMin.current = snapCoordinateValue(x)
            animatedRangeMinX.setOffset(currentOffsetMin.current)
            const animationRangeMinValue =
              -maxAnimationValue.current + currentOffsetMin.current + minimumDifference.current
            newMinValue = _sliderMax.current - getValueFromCoordinate(currentOffsetMin.current)
            newValue = newMinValue
            setMaxSliderMinOffset(animationRangeMinValue)
          } else {
            currentOffsetMax.current = snapCoordinateValue(x - maxAnimationValue.current + handleSize * 2)
            animatedRangeMaxX.setOffset(currentOffsetMax.current)
            const animationRangeMaxValue =
              maxAnimationValue.current + currentOffsetMax.current - minimumDifference.current
            newMaxValue = _sliderMax.current - Math.abs(getValueFromCoordinate(currentOffsetMax.current))
            setMinSliderMaxOffset(animationRangeMaxValue)
          }
        } else {
          if (
            type === 'value' ||
            Math.abs(currentOffsetMin.current - y) <= Math.abs(maxAnimationValue.current + currentOffsetMax.current - y)
          ) {
            currentOffsetMin.current = snapCoordinateValue(y)
            animatedRangeMinY.setOffset(currentOffsetMin.current)
            const animationRangeMinValue =
              -maxAnimationValue.current + currentOffsetMin.current + minimumDifference.current
            newMinValue = _sliderMax.current - getValueFromCoordinate(currentOffsetMin.current)
            newValue = newMinValue
            setMaxSliderMinOffset(animationRangeMinValue)
          } else {
            currentOffsetMax.current = snapCoordinateValue(y - maxAnimationValue.current)
            animatedRangeMaxY.setOffset(currentOffsetMax.current)
            const animationRangeMaxValue =
              maxAnimationValue.current + currentOffsetMax.current - minimumDifference.current
            newMaxValue = _sliderMax.current - getValueFromCoordinate(currentOffsetMax.current)
            setMinSliderMaxOffset(animationRangeMaxValue)
          }
        }
        if (type === 'range') {
          if (
            (newMinValue !== currentMinValue.current && newMinValue < currentMaxValue.current) ||
            (newMaxValue !== currentMaxValue.current && newMaxValue > currentMinValue.current)
          ) {
            currentMinValue.current = newMinValue
            currentMaxValue.current = newMaxValue
            _onSelectedRangeChange?.({
              minimum: +currentMinValue.current.toFixed(_roundDigits),
              maximum: +currentMaxValue.current.toFixed(_roundDigits),
            })
          }
        } else {
          if (newValue !== currentValue.current) {
            currentValue.current = _step.current * Math.round(newValue / _step.current)
            _onValueChange?.(
              +(horizontal
                ? Math.max(_sliderMin.current, _sliderMax.current - currentValue.current)
                : Math.min(_sliderMax.current, currentValue.current)
              ).toFixed(_roundDigits),
            )
          }
        }
      }
    }

    const onMaxRangeGestureStateChange = ({ nativeEvent: { oldState, translationX, translationY } }) => {
      if (oldState === State.ACTIVE) {
        isGestureActive.current = false
        if (horizontal) {
          currentOffsetMax.current += translationX
          animatedRangeMaxX.setValue(0)
        } else {
          currentOffsetMax.current += translationY
          animatedRangeMaxY.setValue(0)
        }

        currentOffsetMax.current = snapCoordinateValue(currentOffsetMax.current)
        if (currentOffsetMax.current < maxSliderMinOffset) {
          currentOffsetMax.current = maxSliderMinOffset
        } else if (currentOffsetMax.current > 0) {
          currentOffsetMax.current = 0
        }
        horizontal
          ? animatedRangeMaxX.setOffset(currentOffsetMax.current)
          : animatedRangeMaxY.setOffset(currentOffsetMax.current)

        const animationRangeMaxValue = maxAnimationValue.current + currentOffsetMax.current - minimumDifference.current
        setMinSliderMaxOffset(animationRangeMaxValue)
      } else {
        isGestureActive.current = true
      }
    }

    const onMinRangeGestureStateChange = ({ nativeEvent }) => {
      const { translationX, translationY, state } = nativeEvent

      if (GESTURE_INACTIVE_STATES.includes(state)) {
        isGestureActive.current = false
        if (horizontal) {
          currentOffsetMin.current += translationX
          animatedRangeMinX.setValue(0)
        } else {
          currentOffsetMin.current += translationY
          animatedRangeMinY.setValue(0)
        }
        currentOffsetMin.current = snapCoordinateValue(currentOffsetMin.current)

        if (currentOffsetMin.current > minSliderMaxOffset) {
          currentOffsetMin.current = minSliderMaxOffset
        } else if (currentOffsetMin.current < 0) {
          currentOffsetMin.current = 0
        }

        horizontal
          ? animatedRangeMinX.setOffset(currentOffsetMin.current)
          : animatedRangeMinY.setOffset(currentOffsetMin.current)

        const animationRangeMinValue = -maxAnimationValue.current + currentOffsetMin.current + minimumDifference.current
        setMaxSliderMinOffset(animationRangeMinValue)
      } else {
        isGestureActive.current = true
      }
    }

    const setValue = useCallback((newValue: number) => {
      if (!newValue && newValue !== 0) Logger.error('Value is required')

      if (!isGestureActive.current) {
        currentValue.current = newValue
        const updatedValue = normalizeValue(newValue)
        if (horizontal) {
          currentOffsetMin.current = (updatedValue - _sliderMin.current) * pointToValueRatio.current
          if (newValue === sliderMax) {
            animatedRangeMinX.setOffset(maxAnimationValue.current)
          }
          else {
            animatedRangeMinX.setOffset(currentOffsetMin.current)
          }
        } else {
          currentOffsetMin.current =
            maxAnimationValue.current - (updatedValue - _sliderMin.current) * pointToValueRatio.current
          animatedRangeMinY.setOffset(currentOffsetMin.current)
        }
      }
    }, [animatedRangeMinX, animatedRangeMinY, horizontal, value, pointToValueRatio.current])

    const setSliderRange = useCallback((sliderMin:number, sliderMax:number) => {
      if (sliderMax === 0 && sliderMin === 0) {
        return
      }
      const sliderDisabled = sliderMin === sliderMax
      if (sliderDisabled) {
        setDisabled(sliderDisabled)
        animatedRangeMinX.setOffset(maxAnimationValue.current)
        animatedRangeMinY.setOffset(-maxAnimationValue.current)
      } else {
        setDisabled(disabled)
      }
      _step.current = step || 1

      _sliderMin.current = (sliderMin ? (sliderDisabled ? sliderMin - 1 : sliderMin) : sliderMin) || 0
      _sliderMax.current = normalizeSliderMax(_sliderMin.current, sliderMax, _step.current) || _sliderMin.current + 1

      pointToValueRatio.current = maxAnimationValue.current / (_sliderMax.current - _sliderMin.current)
      if (snapping) {
        const snapStep = _step.current * pointToValueRatio.current
        minimumDifference.current = (minimumDifference.current / snapStep) * snapStep
        setSnapStep(snapStep)
      }
    }, [sliderMin, sliderMax, step, snapping])

    useEffect(() => {
      if (disabled !== _disabled) {
        setDisabled(!!disabled)
      }
    }, [disabled])

    useEffect(() => {
      if (type === 'range') {
        currentOffsetMax.current =
          Math.round((currentMaxValue.current - _sliderMin.current) * pointToValueRatio.current) -
          maxAnimationValue.current
        horizontal
          ? animatedRangeMaxX.setOffset(currentOffsetMax.current)
          : animatedRangeMaxY.setOffset(currentOffsetMax.current)
      }
    }, [animatedRangeMaxX, animatedRangeMaxY, horizontal, maxSliderMinOffset, type])

    useEffect(() => {
      if (type === 'range') {
        currentOffsetMin.current = Math.round(
          (currentMinValue.current - _sliderMin.current) * pointToValueRatio.current,
        )
        horizontal
          ? animatedRangeMinX.setOffset(currentOffsetMin.current)
          : animatedRangeMinY.setOffset(currentOffsetMin.current)
      }
    }, [animatedRangeMinX, animatedRangeMinY, horizontal, minSliderMaxOffset, type])

    useEffect(() => {
      if (!isGestureActive.current) {
        currentMinValue.current = valueMin
        currentOffsetMin.current = Math.round(valueMin * pointToValueRatio.current)

        const animationRangeMinValue = -maxAnimationValue.current + currentOffsetMin.current + minimumDifference.current
        setMaxSliderMinOffset(animationRangeMinValue)
      }
    }, [valueMin])

    useEffect(() => {
      setSliderRange(sliderMin, sliderMax)
    }, [sliderMin, sliderMax])

    useEffect(() => {
      setSliderRange(_sliderMin.current, _sliderMax.current)
    }, [step])

    useEffect(() => {
      isNumber(value) && setValue(value)
    }, [animatedRangeMinX, animatedRangeMinY, horizontal, value])

    useImperativeHandle(ref, () => ({ setValue, setSliderRange }))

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
        pointToValueRatio.current = maxAnimationValue.current / (_sliderMax.current - _sliderMin.current)
        if (snapping) {
          const snapStep = _step.current * pointToValueRatio.current
          minimumDifference.current = (minimumDifference.current / snapStep) * snapStep
          setSnapStep(snapStep)
        }
        if (type === 'range') {
          currentOffsetMin.current = Math.round((valueMin - _sliderMin.current) * pointToValueRatio.current)
          currentOffsetMax.current = Math.round((valueMax - _sliderMin.current) * pointToValueRatio.current)
          const animationRangeMaxValue = currentOffsetMax.current - minimumDifference.current
          setMinSliderMaxOffset(animationRangeMaxValue)
          const animationRangeMinValue =
            -maxAnimationValue.current + currentOffsetMin.current + minimumDifference.current
          setMaxSliderMinOffset(animationRangeMinValue)
        } else {
          setMinSliderMaxOffset(maxAnimationValue.current)
          const updatedValue = normalizeValue(currentValue.current)
          if (horizontal) {
            currentOffsetMin.current = (updatedValue - _sliderMin.current) * pointToValueRatio.current
            animatedRangeMinX.setOffset(currentOffsetMin.current)
          } else {
            currentOffsetMin.current =
              maxAnimationValue.current - (updatedValue - _sliderMin.current) * pointToValueRatio.current
            animatedRangeMinY.setOffset(currentOffsetMin.current)
          }
        }
      },
    ).current

    const minRangeInterpolationConfig = {
      inputRange: _disabled ? [0, maxAnimationValue.current] : [0, minSliderMaxOffset < 0.1 ? 0.1 : minSliderMaxOffset],
      outputRange: _disabled ? [0, maxAnimationValue.current] : [0, minSliderMaxOffset < 0.1 ? 0.1 : minSliderMaxOffset],
      extrapolate: 'clamp',
    }
    const maxRangeInterpolationConfig = {
      inputRange: _disabled ? [-maxAnimationValue.current, 0] : [maxSliderMinOffset > -0.1 ? -0.1 : maxSliderMinOffset, 0],
      outputRange: _disabled ? [-maxAnimationValue.current, 0] : [maxSliderMinOffset > -0.1 ? -0.1 : maxSliderMinOffset, 0],
      extrapolate: 'clamp',
    }
    if (_disabled) {
      animatedRangeMinX.setOffset(maxAnimationValue.current)
      animatedRangeMinY.setOffset(-maxAnimationValue.current)
    }

    return (
      <View
        /* eslint-disable-next-line react-native/no-inline-styles */
        style={[styles.Container, containerStyle, { flexDirection: horizontal ? 'row' : 'column' }]}
        onLayout={onLayout}
      >
        <View
          /* eslint-disable-next-line react-native/no-inline-styles */
          style={{
            position: 'absolute',
            alignSelf: 'center',
            width: horizontal ? '100%' : barWidth,
            height: horizontal ? barWidth : '100%',
          }}
        >
          <View
            /* eslint-disable-next-line react-native/no-inline-styles */
            style={{
              flex: 1,
              overflow: 'hidden',
              backgroundColor: activeColor,
              borderRadius: barWidth / 2,
              marginHorizontal: horizontal ? handleSize : 0,
              marginVertical: horizontal ? 0 : handleSize,
            }}
          >
            <TapGestureHandler enabled={!_disabled && type === 'value'} onHandlerStateChange={onTapGestureEvent}>
              <Animated.View style={styles.Flex}>
                <Animated.View
                  /* eslint-disable-next-line react-native/no-inline-styles */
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
                    /* eslint-disable-next-line react-native/no-inline-styles */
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
        <PanGestureHandler
          enabled={!_disabled}
          onGestureEvent={onMinRangeGestureEvent}
          onHandlerStateChange={onMinRangeGestureStateChange}
        >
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
          <PanGestureHandler
            enabled={!_disabled}
            onGestureEvent={onMaxRangeGestureEvent}
            onHandlerStateChange={onMaxRangeGestureStateChange}
          >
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
  }),
)
