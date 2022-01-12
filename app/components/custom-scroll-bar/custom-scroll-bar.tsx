import * as React from 'react'
import { Animated, View } from 'react-native'

import { CustomScrollBarStateProps } from './custom-scroll-bar.props'
import { makeStyles } from './custom-scroll-bar.styles'
import { useTheme } from '@theme'
import { Device } from '@utils'
import { useRef } from 'react'

export const CustomScrollBar: React.FunctionComponent<CustomScrollBarStateProps> = (
  props,
) => {
  const {
    divide,
    visibleWidth,
    wholeWidth,
  } = props

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const indicator = useRef(new Animated.Value(0)).current
  const indicatorSize =
    wholeWidth > visibleWidth
      ? visibleWidth * visibleWidth / wholeWidth
      : visibleWidth
  const difference = visibleWidth > indicatorSize ? visibleWidth - indicatorSize : 1

  return (
    <View style={{
      flex: 1,
      backgroundColor: colors.palette.greyD3,
      height: 4,
      width: Device.screenWidth / divide,
      borderRadius: 100,
    }}>
      <Animated.View style={[
        { backgroundColor: colors.palette.blue04, height: 4, borderRadius: 100 }, {
          width: indicatorSize / divide,
          transform: [{
            translateX: Animated.multiply(indicator, (visibleWidth / divide) / (wholeWidth / divide)).interpolate({
              inputRange: [0, difference],
              outputRange: [0, difference / divide],
              extrapolate: 'clamp'
            })
          }]
        }]} />
    </View>
  )
}
