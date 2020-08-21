import React, { memo } from 'react'
import { Animated } from 'react-native'
import { colors } from '../../../../../app/theme'

const ShadowInside = ({ opacity, height, width, position = 'left', scaleRatio }) => {
  const shadowStyle = {
    left: {
      borderTopLeftRadius: 12 * scaleRatio,
      borderBottomLeftRadius: 12 * scaleRatio,
      marginLeft: scaleRatio,
    },
    right: {
      borderTopRightRadius: 12 * scaleRatio,
      borderBottomRightRadius: 12 * scaleRatio,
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
