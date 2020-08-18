import React, { useRef, memo } from 'react'
import { Animated } from 'react-native'

import CardImage from './image'
import { translateZ, getY, sin } from './animated'
import { styles } from './card-turn.styles'

const {
  Value,
  add,
  subtract,
  multiply,
  divide,
} = Animated

function CardTurn({
  height,
  width,
  translateZValue = 1,
  perspective = 1000,
  scaleRatio = 1,
  animatedValue = new Value(0),
  style,
  ...props
}) {
  const _animatedValue = useRef(animatedValue).current

  const size = {
    width: width * scaleRatio,
    height: height * scaleRatio,
    radius: 12 * scaleRatio
  }

  const rotateY = _animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg']
  })

  // scale caed for flip animation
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

  const faceTransform = [{ perspective }, { rotateY }, { scale: sumScale }]
  const backTransform = [{ perspective }, { rotateY: '180deg' }, { rotateY }, { scale: sumScale }]

  const opacity = sin(_animatedValue)

  // return (<Animated.View />)

  return (
    <Animated.View style={[styles.card, size, style]}>
      <Animated.View style={[styles.back, { transform: faceTransform }]}>
        <CardImage
          size={size}
        />
        <Animated.View
          style={[styles.shadow, { opacity, borderRadius: size.radius }]}/>
      </Animated.View>

      <Animated.View style={[styles.face, { transform: backTransform }]}>
        {/* <CardImage */}
        {/*  size={size} */}
        {/*  {...props} */}
        {/* /> */}
        <Animated.View
          style={[styles.shadow, { opacity, borderRadius: size.radius }]}/>
      </Animated.View>
    </Animated.View>
  )
}

export default memo(CardTurn)
