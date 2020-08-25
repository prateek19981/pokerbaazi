import React, { memo } from 'react'
import { Animated } from 'react-native'
import { colors } from '../../../../../app/theme'

const ShadowInside = ({ opacity, height, width, position = 'left', scaleRatio }) => {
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
  }

  return (
    <Animated.View
      style={[commonStyles, shadowStyle]}
    />
  )
}

export default memo(ShadowInside)
