import * as React from 'react'
import { Animated, View } from 'react-native'
import { CustomScrollBarStateProps } from './custom-scroll-bar.props'
import { useTheme } from '@theme'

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

  return (
    <View style={{
      backgroundColor,
      height: containerHeight,
      width: containerWidth,
      borderRadius,
    }}>
      <Animated.View style={{
        backgroundColor: indicatorColor,
        height: indicatorHeight,
        borderRadius,
        width: indicatorWidth,
        transform: [{
          translateX: Animated.multiply(
            containerWidth - indicatorWidth, // const indicator scroll length
            Animated.divide( // scrolling progress: 0 .. 1
              indicator,
              Animated.add(0.1, // added  to handle the case where wholeWidth and visibleWidth are equal
                Animated.subtract( // dynamic content scroll length
                  wholeWidth,
                  visibleWidth
                )
              )
            ).interpolate({ // clamp
              inputRange: [0, 1],
              outputRange: [0, 1],
              extrapolate: 'clamp',
            }),
          ),
        }],
      }} />
    </View>
  )
}
