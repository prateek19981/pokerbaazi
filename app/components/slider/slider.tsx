import React, { useEffect, useRef, useState } from 'react'
import { Animated, Image, View } from 'react-native'
import { SliderProps } from './slider.props'
import { PanGestureHandler, State, TapGestureHandler } from 'react-native-gesture-handler'
import { sliderStyles } from './slider.styles'
import { colors } from '../../theme'

const sliderThumb = require('./assets/thumb-slilder-gameplay.png')
const touchX = new Animated.Value(0)
const touchY = new Animated.Value(0)

const animatedRangeMinX = new Animated.Value(0)
const animatedRangeMinY = new Animated.Value(0)
const animatedRangeMaxX = new Animated.Value(0)
const animatedRangeMaxY = new Animated.Value(0)

export const Slider: React.FunctionComponent<SliderProps> = React.memo((props) => {
  const {
    type = 'value',
    horizontal = false,
    activeColor = colors.palette.blue,
    activeBarStyle,
    inActiveColor = colors.palette.darkGrey,
    inActiveBarStyle,
    value = 0,
    handleType = 'image',
    handleSize = 10,
    sliderMax = 10,
    sliderMin = 0,
    rangeMinValue = 1,
    rangeMaxValue = 4,
    barWidth = 5,
    containerStyle,
    handleImage = sliderThumb,
    handleImageRangeMin,
    handleImageRangeMax,
    snapping = true,
    step,
    onValueChange,
    onSelectedRangeChange,
  } = props

  if (sliderMin >= sliderMax) throw Error(`Maximum slider value (${sliderMax}) should be greater than minimum slider value (${sliderMin})`)
  if (type === 'range' && rangeMinValue >= rangeMaxValue) throw Error(`Maximum range value (${rangeMaxValue}) should be greater than minimum range value (${rangeMinValue})`)

  const maxAnimationValue = useRef(0)
  const measureAllowed = useRef(true)
  const [snapStep, setSnapStep] = useState(1)
  const [maxRangeInterpolationConfig, setMaxRangeInterpolationConfig] = useState({
    inputRange: [0, 100],
    outputRange: [0, 100],
    extrapolate: 'clamp'
  })

  const [minRangeInterpolationConfig, setMinRangeInterpolationConfig] = useState({
    inputRange: [0, 100],
    outputRange: [0, 100],
    extrapolate: 'clamp'
  })

  const currentOffsetMin = useRef(0)
  const currentOffsetMax = useRef(0)
  const onLayoutCalled = useRef(false)

  const currentMinValue = useRef(rangeMinValue)
  const currentMaxValue = useRef(rangeMaxValue)
  const currentValue = useRef(value)

  const maxRangeGestureEventListener = useRef(({ nativeEvent: { translationX, translationY } }) => {
    if (type === 'range') {
      let newMaxValue = currentMaxValue.current
      if (horizontal) {
        newMaxValue = Math.round((maxAnimationValue.current + currentOffsetMax.current + translationX) * (sliderMax - sliderMin) / maxAnimationValue.current)
      } else {
        newMaxValue = Math.round((maxAnimationValue.current + currentOffsetMax.current + translationY) * (sliderMax - sliderMin) / maxAnimationValue.current)
      }
      if (newMaxValue < sliderMin) {
        newMaxValue = sliderMin
      } else if (newMaxValue > sliderMax) {
        newMaxValue = sliderMax
      }
      if (newMaxValue !== currentMaxValue.current && newMaxValue > currentMinValue.current) {
        currentMaxValue.current = newMaxValue
        onSelectedRangeChange && onSelectedRangeChange({ minimum: currentMinValue.current, maximum: currentMaxValue.current })
      }
    }
  }).current

  const minRangeGestureEventListener = useRef(({ nativeEvent: { translationX, translationY } }) => {
    if (type === 'range') {
      let newMinValue = currentMinValue.current

      if (horizontal) {
        newMinValue = sliderMin + Math.round((currentOffsetMin.current + translationX) * (sliderMax - sliderMin) / maxAnimationValue.current)
      } else {
        newMinValue = sliderMin + Math.round((currentOffsetMin.current + translationY) * (sliderMax - sliderMin) / maxAnimationValue.current)
      }
      if (newMinValue < sliderMin) {
        newMinValue = sliderMin
      } else if (newMinValue > sliderMax) {
        newMinValue = sliderMax
      }
      if (newMinValue !== currentMinValue.current && newMinValue < currentMaxValue.current) {
        currentMinValue.current = newMinValue
        onSelectedRangeChange && onSelectedRangeChange({ minimum: currentMinValue.current, maximum: currentMaxValue.current })
      }
    } else {
      let newValue = currentValue.current
      if (horizontal) {
        newValue = sliderMin + sliderMax - Math.round((currentOffsetMin.current + translationX) * ((sliderMax - sliderMin) / maxAnimationValue.current))
      } else {
        newValue = sliderMin + sliderMax - Math.round((currentOffsetMin.current + translationY) * ((sliderMax - sliderMin) / maxAnimationValue.current))
      }
      if (newValue < sliderMin) {
        newValue = sliderMin
      } else if (newValue > sliderMax) {
        newValue = sliderMax
      }
      if (newValue !== currentValue.current) {
        currentValue.current = newValue
        onValueChange(currentValue.current)
      }
    }
  }).current

  const onMaxRangeGestureEvent = useRef(Animated.event([{ nativeEvent: { translationX: animatedRangeMaxX, translationY: animatedRangeMaxY, } }], {
    useNativeDriver: true,
    listener: maxRangeGestureEventListener
  })).current
  const onMinRangeGestureEvent = useRef(Animated.event([{ nativeEvent: { translationX: animatedRangeMinX, translationY: animatedRangeMinY } }], {
    useNativeDriver: true,
    listener: minRangeGestureEventListener
  })).current

  const onTapGestureEvent = ({ nativeEvent: { x, y, oldState } }) => {
    if (oldState === State.ACTIVE) {
      let newValue = currentValue.current;
      let newMinValue = currentMinValue.current;
      let newMaxValue = currentMaxValue.current;

      if (horizontal) {
        if (type === 'value' || Math.abs(currentOffsetMin.current - x) <= Math.abs(maxAnimationValue.current + currentOffsetMax.current - x)) {
          currentOffsetMin.current = x
          animatedRangeMinX.setOffset(currentOffsetMin.current)

          const animationRangeMinValue = (currentOffsetMin.current + handleSize * 4) - (maxAnimationValue.current)
          newMinValue = sliderMin + sliderMax - Math.round((currentOffsetMin.current) * ((sliderMax - sliderMin) / maxAnimationValue.current))
          newValue = newMinValue;
          setMaxRangeInterpolationConfig({
            inputRange: [animationRangeMinValue, 0],
            outputRange: [animationRangeMinValue, 0],
            extrapolate: 'clamp'
          })
        } else {
          currentOffsetMax.current = x - maxAnimationValue.current + handleSize * 2
          animatedRangeMaxX.setOffset(currentOffsetMax.current)

          const animationRangeMaxValue = (maxAnimationValue.current - handleSize * 4) + (currentOffsetMax.current)
          newMaxValue = sliderMin + sliderMax -Math.abs( Math.round((currentOffsetMax.current) * ((sliderMax - sliderMin) / maxAnimationValue.current)))
          setMinRangeInterpolationConfig({
            inputRange: [0, animationRangeMaxValue],
            outputRange: [0, animationRangeMaxValue],
            extrapolate: 'clamp'
          })
        }
      } else {
        if (type === 'value' || Math.abs(currentOffsetMin.current - y) <= Math.abs(maxAnimationValue.current + currentOffsetMax.current - y)) {
          currentOffsetMin.current = y
          animatedRangeMinY.setOffset(currentOffsetMin.current)
          const animationRangeMinValue = (currentOffsetMin.current + handleSize * 4) - (maxAnimationValue.current)
          newMinValue = sliderMin + sliderMax - Math.round((currentOffsetMin.current) * ((sliderMax - sliderMin) / maxAnimationValue.current))
          newValue = newMinValue;
          setMaxRangeInterpolationConfig({
            inputRange: [animationRangeMinValue, 0],
            outputRange: [animationRangeMinValue, 0],
            extrapolate: 'clamp'
          })
        } else {
          currentOffsetMax.current = y - maxAnimationValue.current + handleSize * 2
          animatedRangeMaxY.setOffset(currentOffsetMax.current)
          const animationRangeMaxValue = (maxAnimationValue.current - handleSize * 4) + (currentOffsetMax.current)
          newMaxValue = sliderMin + sliderMax - Math.abs(Math.round((currentOffsetMax.current) * ((sliderMax - sliderMin) / maxAnimationValue.current)))
          console.log(currentOffsetMax.current, newMaxValue);
          setMinRangeInterpolationConfig({
            inputRange: [0, animationRangeMaxValue],
            outputRange: [0, animationRangeMaxValue],
            extrapolate: 'clamp'
          })
        }
      }
      if (type === 'range') {
        if ((newMinValue !== currentMinValue.current && newMinValue < currentMaxValue.current) || (newMaxValue !== currentMaxValue.current && newMaxValue > currentMinValue.current)) {
          currentMinValue.current = newMinValue
          currentMaxValue.current = newMaxValue
          onSelectedRangeChange && onSelectedRangeChange({ minimum: currentMinValue.current, maximum: currentMaxValue.current })
        }
      } else {
        if (newValue !== currentValue.current) {
          currentValue.current = newValue;
          onValueChange && onValueChange(currentValue.current)
        }
      }
    }
  }
  const onMaxRangeGestureStateChange = ({ nativeEvent: { oldState, translationX, translationY } }) => {
    if (oldState === State.ACTIVE) {
      if (horizontal) {
        currentOffsetMax.current += translationX

        if (currentOffsetMax.current < maxRangeInterpolationConfig.inputRange[0]) {
          currentOffsetMax.current = maxRangeInterpolationConfig.inputRange[0]
        } else if (currentOffsetMax.current > -1) {
          currentOffsetMax.current = -1
        }
        animatedRangeMaxX.setOffset(currentOffsetMax.current)
        animatedRangeMaxX.setValue(0)
      } else {
        currentOffsetMax.current += translationY
        if (currentOffsetMax.current < maxRangeInterpolationConfig.inputRange[0]) {
          currentOffsetMax.current = maxRangeInterpolationConfig.inputRange[0]
        } else if (currentOffsetMax.current > -1) {
          currentOffsetMax.current = -1
        }
        animatedRangeMaxY.setOffset(currentOffsetMax.current)
        animatedRangeMaxY.setValue(0)
      }
      const animationRangeMaxValue = (maxAnimationValue.current - handleSize * 4) + (currentOffsetMax.current)
      setMinRangeInterpolationConfig({
        inputRange: [0, animationRangeMaxValue],
        outputRange: [0, animationRangeMaxValue],
        extrapolate: 'clamp'
      })
    }
  }

  const onMinRangeGestureStateChange = ({ nativeEvent: { oldState, translationX, translationY } }) => {
    if (oldState === State.ACTIVE) {
      if (horizontal) {
        currentOffsetMin.current += translationX
        if (currentOffsetMin.current > minRangeInterpolationConfig.inputRange[1]) {
          currentOffsetMin.current = minRangeInterpolationConfig.inputRange[1]
        } else if (currentOffsetMin.current < 1) {
          currentOffsetMin.current = 1
        }
        animatedRangeMinX.setOffset(currentOffsetMin.current)
        animatedRangeMinX.setValue(0)
      } else {
        currentOffsetMin.current += translationY
        if (currentOffsetMin.current > minRangeInterpolationConfig.inputRange[1]) {
          currentOffsetMin.current = minRangeInterpolationConfig.inputRange[1]
        } else if (currentOffsetMin.current < 1) {
          currentOffsetMin.current = 1
        }
        animatedRangeMinY.setOffset(currentOffsetMin.current)
        animatedRangeMinY.setValue(0)
      }
      const animationRangeMinValue = (currentOffsetMin.current + handleSize * 4) - (maxAnimationValue.current)
      setMaxRangeInterpolationConfig({
        inputRange: [animationRangeMinValue, 0],
        outputRange: [animationRangeMinValue, 0],
        extrapolate: 'clamp'
      })
    }
  }

  useEffect(() => {
    if (onLayoutCalled.current) {
      currentOffsetMin.current = Math.round((rangeMinValue - sliderMin) * maxAnimationValue.current / (sliderMax - sliderMin))
      currentOffsetMax.current = Math.round((rangeMaxValue - sliderMin) * maxAnimationValue.current / (sliderMax - sliderMin)) - maxAnimationValue.current
      if (horizontal) {
        animatedRangeMinX.setOffset(currentOffsetMin.current)
        animatedRangeMaxX.setOffset(currentOffsetMax.current)
      } else {
        animatedRangeMinY.setOffset(currentOffsetMin.current)
        animatedRangeMaxY.setOffset(currentOffsetMax.current)
      }

      // setMinRangeInterpolationConfig({
      //   inputRange: [0, (maxAnimationValue.current - handleSize * 2) + (currentOffsetMax.current - handleSize * 2)],
      //   outputRange: [0, (maxAnimationValue.current - handleSize * 2) + (currentOffsetMax.current - handleSize * 2)],
      //   extrapolate: 'clamp'
      // })
      // setMaxRangeInterpolationConfig({
      //   inputRange: [(currentOffsetMin.current + handleSize * 2) - (maxAnimationValue.current - handleSize * 2), 0],
      //   outputRange: [(currentOffsetMin.current + handleSize * 2) - (maxAnimationValue.current - handleSize * 2), 0],
      //   extrapolate: 'clamp'
      // })
    }
  }, [rangeMaxValue, rangeMinValue])

  const onLayout = useRef(({ nativeEvent: { layout: { height, width } } }) => {
    onLayoutCalled.current = true
    measureAllowed.current = false
    if (horizontal) {
      maxAnimationValue.current = width
    } else {
      maxAnimationValue.current = height
    }
    if (snapping) {
      setSnapStep(step * (maxAnimationValue.current - handleSize) / (sliderMax - sliderMin))
    }
    if (type == 'range') {
      currentOffsetMin.current = Math.round((rangeMinValue - sliderMin) * maxAnimationValue.current / (sliderMax - sliderMin))
      currentOffsetMax.current = Math.round((rangeMaxValue - sliderMin) * maxAnimationValue.current / (sliderMax - sliderMin)) - maxAnimationValue.current
      if (horizontal) {
        animatedRangeMinX.setOffset(currentOffsetMin.current)
        animatedRangeMaxX.setOffset(currentOffsetMax.current)
      } else {
        animatedRangeMinY.setOffset(currentOffsetMin.current)
        animatedRangeMaxY.setOffset(currentOffsetMax.current)
      }

      setMinRangeInterpolationConfig({
        inputRange: [0, (maxAnimationValue.current - handleSize * 2) + (currentOffsetMax.current - handleSize * 2)],
        outputRange: [0, (maxAnimationValue.current - handleSize * 2) + (currentOffsetMax.current - handleSize * 2)],
        extrapolate: 'clamp'
      })
      setMaxRangeInterpolationConfig({
        inputRange: [(currentOffsetMin.current + handleSize * 2) - (maxAnimationValue.current - handleSize * 2), 0],
        outputRange: [(currentOffsetMin.current + handleSize * 2) - (maxAnimationValue.current - handleSize * 2), 0],
        extrapolate: 'clamp'
      })
    } else {
      setMinRangeInterpolationConfig({
        inputRange: [0, (maxAnimationValue.current - handleSize * 2)],
        outputRange: [0, (maxAnimationValue.current - handleSize * 2)],
        extrapolate: 'clamp'
      })
    }

  }).current

  return (
    <View
      style={[
        sliderStyles.Wrapper, containerStyle,
        {
          flexDirection: horizontal ? 'row' : 'column',
        }
      ]}
      onLayout={onLayout}>

      <View style={{
        position: 'absolute',
        alignSelf: 'center',
        width: horizontal ? maxAnimationValue.current : barWidth,
        height: horizontal ? barWidth : maxAnimationValue.current,
      }}>
        <View style={{
          flex: 1,
          overflow: 'hidden',
          backgroundColor: activeColor,
          borderRadius: barWidth / 2,
          marginHorizontal: horizontal ? handleSize : 0,
          marginVertical: horizontal ? 0 : handleSize,
        }}>
          <TapGestureHandler
            onHandlerStateChange={onTapGestureEvent}>
            <Animated.View style={{
              flex: 1,
            }}>
              <Animated.View style={[
                {
                  position: 'absolute',
                  height: horizontal ? barWidth : maxAnimationValue.current,
                  width: horizontal ? maxAnimationValue.current : barWidth,
                  backgroundColor: inActiveColor,
                  transform: [
                    {
                      translateX: horizontal ? Animated.subtract(Animated.subtract(
                        Animated.add(animatedRangeMinX, snapStep / 2),
                        Animated.modulo(Animated.add(animatedRangeMinX, snapStep / 2), snapStep)
                      ).interpolate(minRangeInterpolationConfig as Animated.InterpolationConfigType), maxAnimationValue.current) : 0
                    },
                    {
                      translateY: horizontal ? 0 : Animated.subtract(Animated.subtract(
                        Animated.add(animatedRangeMinY, snapStep / 2),
                        Animated.modulo(Animated.add(animatedRangeMinY, snapStep / 2), snapStep)
                      ).interpolate(minRangeInterpolationConfig as Animated.InterpolationConfigType), maxAnimationValue.current)
                    },
                  ]
                }]} />
              {
                type === 'range' ?
                  <Animated.View style={[
                    {
                      position: 'absolute',
                      height: horizontal ? barWidth : maxAnimationValue.current,
                      width: horizontal ? maxAnimationValue.current : barWidth,
                      backgroundColor: inActiveColor,
                      transform: [
                        {
                          translateX: horizontal ? Animated.add(Animated.subtract(
                            Animated.add(animatedRangeMaxX, snapStep / 2),
                            Animated.modulo(Animated.add(animatedRangeMaxX, snapStep / 2), snapStep)
                          ).interpolate(maxRangeInterpolationConfig as Animated.InterpolationConfigType), (maxAnimationValue.current - handleSize * 2)) : 0
                        },
                        {
                          translateY: horizontal ? 0 : Animated.add(Animated.subtract(
                            Animated.add(animatedRangeMaxY, snapStep / 2),
                            Animated.modulo(Animated.add(animatedRangeMaxY, snapStep / 2), snapStep)
                          ).interpolate(maxRangeInterpolationConfig as Animated.InterpolationConfigType), (maxAnimationValue.current - handleSize * 2))
                        },
                      ]
                    }]} />
                  : null
              }

            </Animated.View>
          </TapGestureHandler>
        </View>
      </View>
      <PanGestureHandler
        onGestureEvent={onMinRangeGestureEvent}
        onHandlerStateChange={onMinRangeGestureStateChange}
      >
        <Animated.View style={[
          {
            transform: [
              {
                translateX: horizontal ? Animated.subtract(
                  Animated.add(animatedRangeMinX, snapStep / 2),
                  Animated.modulo(Animated.add(animatedRangeMinX, snapStep / 2), snapStep)
                ).interpolate(minRangeInterpolationConfig as Animated.InterpolationConfigType)
                  : 0
              },
              {
                translateY: horizontal ? 0 : Animated.subtract(
                  Animated.add(animatedRangeMinY, snapStep / 2),
                  Animated.modulo(Animated.add(animatedRangeMinY, snapStep / 2), snapStep)
                ).interpolate(minRangeInterpolationConfig as Animated.InterpolationConfigType)
              },
            ]
          }]}>
          {
            handleType === 'image'
              ? <Image style={{ height: handleSize * 2, width: handleSize * 2 }}
                source={(horizontal ? handleImageRangeMax : handleImageRangeMin) || handleImage} />
              : <View style={{
                backgroundColor: activeColor,
                borderRadius: handleSize,
                height: handleSize * 2,
                width: handleSize * 2,
              }} />
          }
        </Animated.View>
      </PanGestureHandler>
      {
        type === 'range' ?
          <PanGestureHandler
            onGestureEvent={onMaxRangeGestureEvent}
            onHandlerStateChange={onMaxRangeGestureStateChange}
          >
            <Animated.View style={[
              {
                transform: [
                  {
                    translateX: horizontal ?
                      Animated.subtract(
                        Animated.add(animatedRangeMaxX, snapStep / 2),
                        Animated.modulo(Animated.add(animatedRangeMaxX, snapStep / 2), snapStep)
                      ).interpolate(maxRangeInterpolationConfig as Animated.InterpolationConfigType)
                      : 0
                  },
                  {
                    translateY: horizontal ? 0 : Animated.subtract(
                      Animated.add(animatedRangeMaxY, snapStep / 2),
                      Animated.modulo(Animated.add(animatedRangeMaxY, snapStep / 2), snapStep)
                    ).interpolate(maxRangeInterpolationConfig as Animated.InterpolationConfigType)
                  },
                ]
              }]}>
              {
                handleType === 'image'
                  ? <Image style={{ height: handleSize * 2, width: handleSize * 2 }}
                    source={(horizontal ? handleImageRangeMax : handleImageRangeMin) || handleImage} />
                  : <View style={{
                    backgroundColor: activeColor,
                    borderRadius: handleSize,
                    height: handleSize * 2,
                    width: handleSize * 2,
                  }} />
              }
            </Animated.View>
          </PanGestureHandler>
          : null
      }
    </View>
  )
})
