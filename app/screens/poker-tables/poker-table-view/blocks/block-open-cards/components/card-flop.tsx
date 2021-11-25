import React from 'react'
import { Animated } from 'react-native'

import { IconCard } from '@components'
import { CardProps } from './card.props'
import { styles } from './card-flop.styles'

function CardFlop({ height, cardRef, width, scaleRatio = 1, shadow, style, ...props }: CardProps) {
  const size = { width: width * scaleRatio, height: height * scaleRatio }

  return (
    <Animated.View
      style={[
        styles.face,
        size,
        shadow,
        style
      ]}
    >
      <IconCard
        style={size}
        ref={cardRef}
        {...props}
      />
    </Animated.View>
  )
}

export default CardFlop
