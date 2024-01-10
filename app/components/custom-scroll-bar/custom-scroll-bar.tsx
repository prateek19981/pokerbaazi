import * as React from 'react'
import { ColorValue, View } from 'react-native'
import Reanimated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated'
import { useTheme } from '@theme'

export interface CustomScrollBarStateProps {
  visibleWidth: SharedValue<number>
  wholeWidth: SharedValue<number>
  indicator: SharedValue<number>
  indicatorWidth?: number
  indicatorHeight?: number
  containerWidth?: number
  containerHeight?: number
  indicatorColor?: ColorValue
  backgroundColor?: ColorValue
  borderRadius?: number
}

export const CustomScrollBar: React.FunctionComponent<CustomScrollBarStateProps> = (props) => {
  const { colors } = useTheme()

  const {
    wholeWidth,
    visibleWidth,
    indicator,
    indicatorWidth = 20,
    indicatorHeight = 4,
    containerWidth = 100,
    containerHeight = 4,
    indicatorColor = colors.scrollIndicatorColor,
    backgroundColor = colors.scrollIndicatorBackgroundColor,
    borderRadius = 100,
  } = props

  const indicatorStyle = useAnimatedStyle(() => {
    // Added 0.1 to handle the case where wholeWidth and visibleWidth are equal
    const divisor = (indicator.value / (0.1 + wholeWidth.value - visibleWidth.value))
    const value = (containerWidth - indicatorWidth) * Math.max(Math.min(divisor, 1), 0)

    return {
      backgroundColor: indicatorColor,
      height: indicatorHeight,
      borderRadius,
      width: indicatorWidth,
      transform: [{ translateX: value }]
    }
  })

  return (
    <View style={{ backgroundColor, height: containerHeight, width: containerWidth, borderRadius }}>
      <Reanimated.View style={indicatorStyle} />
    </View>
  )
}
