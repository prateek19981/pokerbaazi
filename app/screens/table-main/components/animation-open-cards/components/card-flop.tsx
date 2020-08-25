import React from 'react'
import { Animated } from 'react-native'

import { IconCard } from '@components'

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
      <IconCard
        style={size}
        {...props}
      />
    </Animated.View>
  )
}

export default CardFlop
