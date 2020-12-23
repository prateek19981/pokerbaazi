import React, { useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import { CardProps } from './card.props'
import { IconCard } from '@components'
import { getY, sin, translateZ } from '@utils'
import { styles } from './card-turn.styles'

const {
  Value,
  add,
  subtract,
  multiply,
} = Animated

function CardTurn({
  cardRef,
  height,
  width,
  translateZValue = 1,
  scaleRatio,
  perspective = 1000,
  animatedValue = new Value(0),
  style,
  shadow,
  ...props
}: CardProps) {
  const _animatedValue = useRef(animatedValue).current

  const size = {
    width: width * scaleRatio,
    height: height * scaleRatio,
    radius: 5
  }

  const { faceTransform, backTransform, opacity } = useMemo(() => {
    const rotateY = _animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '180deg']
    })

    const scale = translateZ(
      perspective,
      getY(
        size.width / 2,
        _animatedValue
      )
    )

    const additionalScale = subtract(
      translateZ(
        perspective,
        multiply(
          translateZValue - size.width,
          _animatedValue.interpolate({
            inputRange: [0, 0.5, 1],
            outputRange: [0, 1, 0],
            extrapolate: 'clamp'
          })
        ),
      ),
      1
    )
    const sumScale = add(scale, additionalScale)

    return {
      faceTransform: [{ perspective }, { rotateY }, { scale: sumScale }],
      backTransform: [{ perspective }, { rotateY: '180deg' }, { rotateY }, { scale: sumScale }],
      opacity: sin(_animatedValue),
    }
  }, [_animatedValue, perspective, size.width, translateZValue])

  return (
    <Animated.View style={[styles.card, shadow, size, style]}>
      <Animated.View style={[styles.back, { transform: faceTransform }]}>
        <IconCard style={size} />
        <Animated.View
          style={[styles.shadow, { opacity, borderRadius: size.radius }]}/>
      </Animated.View>

      <Animated.View style={[styles.face, { transform: backTransform }]}>
        <IconCard
          ref={cardRef}
          style={size}
          {...props}
        />
        <Animated.View
          style={[styles.shadow, { opacity, borderRadius: size.radius }]}/>
      </Animated.View>
    </Animated.View>
  )
}

export default CardTurn
