import * as React from 'react'
import { Animated, View } from 'react-native'

import { CustomScrollBarStateProps } from './custom-scroll-bar.props'
import { makeStyles } from './custom-scroll-bar.styles'
import { useTheme } from '@theme'

export const CustomScrollBar: React.FunctionComponent<CustomScrollBarStateProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    wholeWidth,
    visibleWidth,
    indicator,
    indicatorWidth = 20,
    indicatorHeight = 4,
    containerWidth = 100,
    containerHeight = 4,
    indicatorColor = colors.palette.blue04,
    backgroundColor = colors.palette.greyD3,
    borderRadius = 100
  } = props

  const difference = Math.abs(wholeWidth - visibleWidth)

  return (
    <View style={{
      backgroundColor: backgroundColor,
      height: containerHeight,
      width: containerWidth,
      borderRadius: borderRadius,
    }}>
      <Animated.View style={{
        backgroundColor: indicatorColor,
        height: indicatorHeight,
        borderRadius: borderRadius,
        width: indicatorWidth,
        transform: [{
          translateX: indicator.interpolate({
            inputRange: [0, difference],
            outputRange: [0, containerWidth - indicatorWidth],
            extrapolate: 'clamp'
          })
        }]
      }} />
    </View>
  )
}
