import React, { memo } from 'react'
import { Animated, ViewStyle } from 'react-native'
import { colors } from '@theme'

interface ShadowProps {
  opacity: any
  height: number
  width: number
  position: string
  scaleRatio: number
}

const ShadowInside = memo((props: ShadowProps) => {
  const { opacity, height, width, position = 'left', scaleRatio } = props
  const shadowStyle = {
    left: {
      borderTopLeftRadius: 5,
      borderBottomLeftRadius: 5,
      marginLeft: scaleRatio,
    },
    right: {
      borderTopRightRadius: 5,
      borderBottomRightRadius: 5,
      marginRight: scaleRatio,
    }
  }[position]

  const commonStyles = {
    position: 'absolute',
    top: scaleRatio,
    bottom: scaleRatio,
    backgroundColor: colors.palette.black25,
    opacity,
    height: height - scaleRatio * 2,
    width,
  } as ViewStyle

  return (
    <Animated.View
      style={[commonStyles, shadowStyle]}
    />
  )
})

export default ShadowInside
