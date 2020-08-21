import React, { memo } from 'react'
import { Animated } from 'react-native'
import CardImage from './image'
import { styles } from './card-flop.styles'

function CardFlop({ height, width, scaleRatio = 1, style, ...props }) {
  const size = { width: width * scaleRatio, height: height * scaleRatio }

  return (
    <Animated.View
      style={[
        styles.face,
        size,
        style
      ]}
    >
      <CardImage
        size={size}
        {...props}
      />
    </Animated.View>
  )
}

export default memo(CardFlop)
