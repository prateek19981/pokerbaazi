import React, {useEffect, useRef, useState} from 'react'
import {Animated, Image, View} from 'react-native'
import {SliderProps} from './slider.props'
import {PanGestureHandler, State, TapGestureHandler} from 'react-native-gesture-handler'
import {sliderStyles} from './slider.styles'
import {colors} from '../../theme'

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
    rangeMinValue = sliderMin,
    rangeMaxValue = sliderMax,
    barWidth = 5,
    containerStyle,
    handleImage = sliderThumb,
    handleImageRangeMin,
    handleImageRangeMax,
    precise = false,
    snapping: snapping = true,
    transferControl = false,
    onValueChange,
    onSelectedRangeChange,
  } = props

  if (sliderMin >= sliderMax) throw Error(`Maximum slider value (${sliderMax}) should be greater than minimum slider value (${sliderMin})`)
  if (type === 'range' && rangeMinValue >= rangeMaxValue) throw Error(`Maximum range value (${rangeMaxValue}) should be greater than minimum range value (${rangeMinValue})`)

  const panGestureHandlerRef = useRef(null)
  const tapGestureHandlerRef = useRef(null)
  const maxAnimationValue = useRef(0)
  const currentValue = useRef(value)
  const measureAllowed = useRef(true)
  const activeSlider = useRef({min: false, max: false}).current
  const currentRange = useRef({
    rangeMinValue: horizontal ? rangeMinValue : rangeMaxValue,
    rangeMaxValue: horizontal ? rangeMaxValue : rangeMinValue
  }).current
  const convertValueToCoordinates = useRef((value: number) => {
    return Math.round((value - sliderMin) * maxAnimationValue.current / (sliderMax - sliderMin))
  }).current

  const convertCoordinatesToValue = useRef((coordinate: number) => {
    return Math.round(coordinate * ((sliderMax - sliderMin) / maxAnimationValue.current) + sliderMin)
  }).current

  const [interpolationConfig, setInterpolationConfig] = useState({
    inputRange: [0, maxAnimationValue.current],
    outputRange: [barWidth / 2, maxAnimationValue.current - barWidth / 2],
    extrapolate: 'clamp'
  })

  const valueChangeListener = useRef(({nativeEvent: {x, y, oldState}}) => {
    const maxValue = maxAnimationValue.current
    let newValue = horizontal ? x : maxValue - y
    newValue = convertCoordinatesToValue(newValue)
    if (newValue < 0) {
      newValue = 0
    } else if (newValue > sliderMax) {
      newValue = sliderMax
    }
    if (newValue != currentValue.current) {
      currentValue.current = newValue
      onValueChange && onValueChange(newValue)
    }
    if (oldState === State.ACTIVE) {
      snapSlider()
    }
  }).current

  const onValueGestureEvent = useRef(Animated.event([{nativeEvent: {x: touchX, y: touchY}}], {
    useNativeDriver: true,
    listener: valueChangeListener
  })).current

  const rangeAnimationValues = useRef({
    minX: 0,
    minY: 0,
    maxX: maxAnimationValue.current,
    maxY: maxAnimationValue.current
  }).current

  const rangeChangeListener = useRef(({nativeEvent: {x, y, oldState}}) => {
    let newMinRangeValue = 0;
    let newMaxRangeValue = 0
    let updated = false
    if (x < 0) {
      x = 0
    } else if (x > maxAnimationValue.current) {
      x = maxAnimationValue.current
    }
    if (y < 0) {
      y = 0
    } else if (y > maxAnimationValue.current) {
      y = maxAnimationValue.current
    }

    if (horizontal) {
      if (Math.abs(rangeAnimationValues.minX - x) <= Math.abs(rangeAnimationValues.maxX - x)) {
        if ((transferControl || !activeSlider.max) && (precise || rangeAnimationValues.maxX - x >= handleSize * 3 / 2)) {
          animatedRangeMinX.setValue(x)
          rangeAnimationValues.minX = x
          updated = true
          activeSlider.min = true
        }
      } else {
        if ((transferControl || !activeSlider.min) && (precise || x - rangeAnimationValues.minX >= handleSize * 3 / 2)) {
          animatedRangeMaxX.setValue(x)
          rangeAnimationValues.maxX = x
          updated = true
          activeSlider.max = true
        }
      }
      newMinRangeValue = rangeAnimationValues.minX
      newMaxRangeValue = rangeAnimationValues.maxX
    } else {
      if (Math.abs(rangeAnimationValues.minY - y) <= Math.abs(rangeAnimationValues.maxY - y)) {
        if ((transferControl || !activeSlider.max) && (precise || rangeAnimationValues.maxY - y >= handleSize * 3 / 2)) {
          animatedRangeMinY.setValue(y)
          rangeAnimationValues.minY = y
          updated = true
          activeSlider.min = true
        }
      } else {
        if ((transferControl || !activeSlider.min) && (precise || y - rangeAnimationValues.minY >= handleSize * 3 / 2)) {
          animatedRangeMaxY.setValue(y)
          rangeAnimationValues.maxY = y
          updated = true
          activeSlider.max = true
        }
      }
      const maxValue = maxAnimationValue.current
      newMinRangeValue = maxValue - rangeAnimationValues.minY
      newMaxRangeValue = maxValue - rangeAnimationValues.maxY
    }

    if (updated) {
      newMinRangeValue = convertCoordinatesToValue(newMinRangeValue)
      newMaxRangeValue = convertCoordinatesToValue(newMaxRangeValue)

      if ((newMinRangeValue != currentRange.rangeMinValue && (horizontal ? newMinRangeValue < currentRange.rangeMaxValue : newMinRangeValue > currentRange.rangeMaxValue)) ||
        (newMaxRangeValue != currentRange.rangeMaxValue && (horizontal ? newMaxRangeValue > currentRange.rangeMinValue : newMaxRangeValue < currentRange.rangeMinValue))) {
        currentRange.rangeMinValue = newMinRangeValue
        currentRange.rangeMaxValue = newMaxRangeValue

        onSelectedRangeChange && onSelectedRangeChange({
          minimum: horizontal ? currentRange.rangeMinValue : sliderMax - currentRange.rangeMinValue,
          maximum: horizontal ? currentRange.rangeMaxValue : sliderMax - currentRange.rangeMaxValue,
        })
      }
      if (snapping && oldState === State.ACTIVE) {
        snapSlider()
      }
    }
  }).current

  const snapSlider = useRef(() => {
    if (type === 'range') {
      if (horizontal) {
        rangeAnimationValues.minX = convertValueToCoordinates(currentRange.rangeMinValue)
        animatedRangeMinX.setValue(rangeAnimationValues.minX)
        rangeAnimationValues.maxX = convertValueToCoordinates(currentRange.rangeMaxValue)
        animatedRangeMaxX.setValue(rangeAnimationValues.maxX)
      } else {
        const maxValue = maxAnimationValue.current
        rangeAnimationValues.minY = maxValue - convertValueToCoordinates(currentRange.rangeMinValue)
        animatedRangeMinY.setValue(rangeAnimationValues.minY)
        rangeAnimationValues.maxY = maxValue - convertValueToCoordinates(currentRange.rangeMaxValue)
        animatedRangeMaxY.setValue(rangeAnimationValues.maxY)
      }
    } else {
      const newValue = convertValueToCoordinates(currentValue.current)
      if (horizontal) {
        touchX.setValue(newValue)
      } else {
        touchY.setValue(maxAnimationValue.current - newValue)
      }
    }
  }).current

  const panGestureStateChange = useRef(({nativeEvent: {oldState, state}}) => {
    if (oldState === State.ACTIVE) {
      // console.log({oldState})
      setTimeout(() => {
        activeSlider.max = false
        activeSlider.min = false
        snapSlider()
      }, 50)
    }
  }).current

  const onLayout = useRef(({nativeEvent: {layout: {height, width}}}) => {
    measureAllowed.current = false
    if (horizontal) {
      maxAnimationValue.current = width
    } else {
      maxAnimationValue.current = height
    }
    interpolationConfig.inputRange = [0, maxAnimationValue.current]
    interpolationConfig.outputRange = [0, maxAnimationValue.current]

    if (type === 'range') {
      if (horizontal) {
        rangeAnimationValues.maxX = maxAnimationValue.current
      } else {
        rangeAnimationValues.maxY = maxAnimationValue.current
      }
    }

    setInterpolationConfig({
      inputRange: [0, maxAnimationValue.current],
      outputRange: [barWidth / 2, maxAnimationValue.current - barWidth / 2],
      extrapolate: 'clamp'
    })
  }).current

  useEffect(() => {
    if (type === 'range') {
      const newMinValue = convertValueToCoordinates(rangeMinValue)
      const newMaxValue = convertValueToCoordinates(rangeMaxValue)
      if (horizontal) {
        animatedRangeMinX.setValue(newMinValue)
        rangeAnimationValues.minX = newMinValue
        animatedRangeMaxX.setValue(newMaxValue)
        rangeAnimationValues.maxX = newMaxValue
      } else {
        rangeAnimationValues.minY = newMinValue
        animatedRangeMinY.setValue(rangeAnimationValues.minY)
        rangeAnimationValues.maxY = newMaxValue
        animatedRangeMaxY.setValue(rangeAnimationValues.maxY)
      }
    } else {
      const newValue = convertValueToCoordinates(value)
      if (horizontal) {
        touchX.setValue(newValue)
      } else {
        touchY.setValue(maxAnimationValue.current - newValue)
      }
    }
  }, [interpolationConfig])

  useEffect(() => {
    currentValue.current = value
  }, [value])

  useEffect(() => {
    currentRange.rangeMinValue = horizontal ? rangeMinValue : sliderMax - rangeMinValue
    currentRange.rangeMaxValue = horizontal ? rangeMaxValue : sliderMax - rangeMaxValue
  }, [rangeMinValue, rangeMaxValue])

  return (
    <View style={[sliderStyles.Wrapper, containerStyle]}>
      <PanGestureHandler
        ref={panGestureHandlerRef}
        simultaneousHandlers={tapGestureHandlerRef}
        onGestureEvent={type === 'range' ? rangeChangeListener : onValueGestureEvent}
        onHandlerStateChange={snapping && panGestureStateChange}
      >
        <Animated.View style={[sliderStyles.PanGestureContainer, {flexDirection: horizontal ? 'row' : 'column'}]}>
          <TapGestureHandler
            ref={tapGestureHandlerRef}
            simultaneousHandlers={panGestureHandlerRef}
            onHandlerStateChange={type === 'range' ? rangeChangeListener : onValueGestureEvent}
          >
            {
              type == 'range'
                ? <Animated.View
                  style={[sliderStyles.TapGestureContainer, {flexDirection: horizontal ? 'row' : 'column'}]}
                  onLayout={measureAllowed.current && onLayout}
                >

                  <View style={{
                    ...activeBarStyle,
                    flex: 1,
                    overflow: 'hidden',
                    height: barWidth,
                    width: barWidth,
                    flexDirection: horizontal ? 'row' : 'column',
                    borderRadius: barWidth / 2,
                    backgroundColor: activeColor,
                  }}>
                    <Animated.View style={{
                      ...inActiveBarStyle,
                      flex: 1,
                      position: 'absolute',
                      height: horizontal ? barWidth : maxAnimationValue.current,
                      width: horizontal ? maxAnimationValue.current : barWidth,
                      flexDirection: horizontal ? 'row' : 'column',
                      backgroundColor: inActiveColor,
                      borderRadius: barWidth,
                      transform: [
                        {translateX: horizontal ? animatedRangeMaxX.interpolate(interpolationConfig as Animated.InterpolationConfigType) : 0},
                        {translateY: horizontal ? 0 : animatedRangeMaxY.interpolate(interpolationConfig as Animated.InterpolationConfigType)},
                      ]
                    }}/>
                    <Animated.View style={{
                      ...inActiveBarStyle,
                      flex: 1,
                      position: 'absolute',
                      height: horizontal ? barWidth : maxAnimationValue.current,
                      width: horizontal ? maxAnimationValue.current : barWidth,
                      flexDirection: horizontal ? 'row' : 'column',
                      backgroundColor: inActiveColor,
                      borderRadius: barWidth,
                      transform: [
                        {translateX: horizontal ? Animated.subtract(animatedRangeMinX.interpolate(interpolationConfig as Animated.InterpolationConfigType), maxAnimationValue.current) : 0},
                        {translateY: horizontal ? 0 : Animated.subtract(animatedRangeMinY.interpolate(interpolationConfig as Animated.InterpolationConfigType), maxAnimationValue.current)},
                      ]
                    }}/>
                  </View>
                  <Animated.View
                    style={{
                      position: 'absolute',
                      alignItems: 'center',
                      transform: [
                        {translateX: horizontal ? Animated.subtract(animatedRangeMaxX.interpolate(interpolationConfig as Animated.InterpolationConfigType), handleSize) : 0},
                        {translateY: horizontal ? 0 : Animated.subtract(animatedRangeMaxY.interpolate(interpolationConfig as Animated.InterpolationConfigType), handleSize)},
                      ],
                    }}
                  >
                    {
                      handleType === 'image'
                        ? <Image style={{height: handleSize * 2, width: handleSize * 2}}
                                 source={(horizontal ? handleImageRangeMax : handleImageRangeMin) || handleImage}/>
                        : <View style={{
                          ...activeBarStyle,
                          backgroundColor: activeColor,
                          borderRadius: handleSize,
                          height: handleSize * 2,
                          width: handleSize * 2,
                        }}/>
                    }

                  </Animated.View>
                  <Animated.View
                    style={{
                      position: 'absolute',
                      transform: [
                        {translateX: horizontal ? Animated.subtract(animatedRangeMinX.interpolate(interpolationConfig as Animated.InterpolationConfigType), handleSize) : 0},
                        {translateY: horizontal ? 0 : Animated.subtract(animatedRangeMinY.interpolate(interpolationConfig as Animated.InterpolationConfigType), handleSize)},
                      ],
                    }}
                  >
                    {
                      handleType === 'image'
                        ? <Image style={{height: handleSize * 2, width: handleSize * 2}}
                                 source={(horizontal ? handleImageRangeMin : handleImageRangeMax) || handleImage}/>
                        : <View style={{
                          ...activeBarStyle,
                          backgroundColor: activeColor,
                          borderRadius: handleSize,
                          height: handleSize * 2,
                          width: handleSize * 2,
                        }}/>
                    }
                  </Animated.View>
                </Animated.View>
                : <Animated.View
                  style={[sliderStyles.TapGestureContainer, {flexDirection: horizontal ? 'row' : 'column'}]}
                  onLayout={measureAllowed.current && onLayout}
                >
                  <View style={[
                    horizontal ? activeBarStyle : inActiveBarStyle,
                    {
                      flex: 1,
                      overflow: 'hidden',
                      height: barWidth,
                      width: barWidth,
                      flexDirection: horizontal ? 'row' : 'column',
                      backgroundColor: horizontal ? activeColor : inActiveColor,
                      borderRadius: barWidth,
                    }]}>
                    <Animated.View style={[
                      horizontal ? inActiveBarStyle : activeBarStyle,
                      {
                        flex: 1,
                        backgroundColor: horizontal ? inActiveColor : activeColor,
                        transform: [
                          {translateX: horizontal ? touchX.interpolate(interpolationConfig as Animated.InterpolationConfigType) : 0},
                          {translateY: horizontal ? 0 : touchY.interpolate(interpolationConfig as Animated.InterpolationConfigType)}
                        ]
                      }]}/>
                  </View>
                  <Animated.View
                    style={{
                      position: 'absolute',
                      transform: [
                        {translateX: horizontal ? Animated.subtract(touchX.interpolate(interpolationConfig as Animated.InterpolationConfigType), handleSize) : 0},
                        {translateY: horizontal ? 0 : Animated.subtract(touchY.interpolate(interpolationConfig as Animated.InterpolationConfigType), handleSize)},
                      ],
                    }}
                  >
                    {
                      handleType === 'image'
                        ? <Image style={{height: handleSize * 2, width: handleSize * 2}} source={handleImage}/>
                        : <View style={{
                          ...activeBarStyle,
                          backgroundColor: activeColor,
                          borderRadius: handleSize,
                          height: handleSize * 2,
                          width: handleSize * 2
                        }}/>
                    }
                  </Animated.View>
                </Animated.View>
            }
          </TapGestureHandler>
        </Animated.View>
      </PanGestureHandler>
    </View>
  )
})
