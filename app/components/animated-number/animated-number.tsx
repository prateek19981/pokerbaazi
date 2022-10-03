import React, { useEffect, useRef } from 'react'
import { View, Animated, TextStyle, ViewStyle } from 'react-native'

import { useTheme } from '@theme'

import { CustomText } from '../custom-native-components'

import { makeStyles } from './animated-number.styles'

interface AnimatedNumberProps {
  value: number
  height: number
  duration?: number
  numberStyle?: TextStyle
  containerStyle?: ViewStyle
}

const numbers = Array(10).fill(0).map((_, i) => i)

const NumberElement = ({ value, height, numberStyle, duration = 500 }) => {

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const animatedValue = useRef(new Animated.Value(0)).current

  const animatedStyle = useRef({
    height,
    transform: [{ translateY: Animated.multiply(animatedValue, -height) }]
  }).current

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: +value,
      duration,
      useNativeDriver: true
    }).start()
  }, [value])

  return (
    <Animated.View style={animatedStyle}>
      {numbers.map(number => <CustomText key={`${number}`} style={[styles.NumberText, numberStyle, { height }]}>{number}</CustomText>)}
    </Animated.View>
  )
}

export const AnimatedNumber = (props: AnimatedNumberProps) => {
  const { value, height, duration, containerStyle, numberStyle } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const valuesArray = String(value).split('')

  const finalHeight = height || containerStyle.height || 50

  return (
    <View style={[styles.Container, containerStyle, { height: finalHeight }]}>
      {
        valuesArray.map((item, index) => {
          return (<NumberElement key={`${index}`} value={item} height={finalHeight} numberStyle={numberStyle} duration={duration} />)
        })
      }
    </View>
  )
}
