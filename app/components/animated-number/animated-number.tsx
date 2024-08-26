import React, { memo, useEffect, useRef } from 'react'
import { View, Animated, TextStyle, ViewStyle } from 'react-native'

import { useTheme } from '@theme'

import { CustomText } from '../custom-native-components'

import { makeStyles } from './animated-number.styles'

interface AnimatedNumberProps {
  value: number | string
  height?: number
  duration?: number
  animateOnLoad?: boolean
  numberStyle?: TextStyle
  decimalStyle?: TextStyle
  containerStyle?: ViewStyle
  onAnimationFinished?: () => void
}

const numbers = Array(10).fill(0).map((_, i) => i)

const NumberElement = ({ value, height, numberStyle, duration = 500, animateOnLoad = true, onAnimationFinished }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animatedValue = useRef(new Animated.Value(animateOnLoad ? 0 : +value)).current

  const animatedStyle = useRef({
    height,
    transform: [{ translateY: Animated.multiply(animatedValue, -height) }]
  }).current

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: +value,
      duration,
      useNativeDriver: true
    }).start(({ finished }) => finished && onAnimationFinished?.())
  }, [value])

  return (
    <Animated.View style={animatedStyle}>
      {numbers.map(number => <CustomText key={`${number}`} style={[styles.NumberText, numberStyle, { height }]}>{number}</CustomText>)}
    </Animated.View>
  )
}

const AnimatedNumberComponent = (props: AnimatedNumberProps) => {
  const { value, height, duration, animateOnLoad, containerStyle, numberStyle, decimalStyle, onAnimationFinished } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animationEventSent = useRef(false)

  const valuesArray = String(value).split('')

  const finalHeight = height || containerStyle?.height || 50

  const onNumberUpdated = onAnimationFinished ? () => {
    if (!animationEventSent.current) {
      animationEventSent.current = true
      onAnimationFinished?.()
    }
  } : null

  useEffect(() => {
    animationEventSent.current = false
  }, [value])

  return (
    <View style={[styles.Container, containerStyle, { height: finalHeight }]}>
      {
        valuesArray.map((item, index) => {
          if ((/[0-9]/).test(item)) {
            return (<NumberElement key={`${index}`} value={item} height={finalHeight} numberStyle={numberStyle} duration={duration} animateOnLoad={animateOnLoad} onAnimationFinished={onNumberUpdated}/>)
          } else {
            const isCommaOrDecimal = [',', '.'].includes(item)
            return <CustomText key={`${index}`} style={[isCommaOrDecimal ? decimalStyle || styles.DecimalCommaText : styles.NumberText, numberStyle]}>{item}</CustomText>
          }
        })
      }
    </View>
  )
}

export const AnimatedNumber = memo(AnimatedNumberComponent, (prevProps, nextProps) => prevProps.value === nextProps.value)
