import React, { useCallback, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import { CardProps } from './card.props'
import { IconCard } from '@components'
import { sin, translateZ } from '@utils'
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
  supportHighlight = true,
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
      inputRange: [0, 1, 1.5, 2],
      outputRange: ['0deg', '180deg', '270deg', '360deg']
    })

    const scale = translateZ(
      perspective,
      sin(
        Animated.multiply(_animatedValue, Math.PI),
        size.width / 2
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
      opacity: sin(Animated.multiply(_animatedValue, Math.PI)),
    }
  }, [_animatedValue, perspective, size.width, translateZValue])

  const backCardRef = useRef(null)
  const frontCardRef = useRef(null)

  const setIcon = useCallback((icon: string, frontDeckType?: string, backDeckType?: string) => {
    frontCardRef.current.setIcon(icon, frontDeckType)
    backCardRef.current.setIcon('CB', backDeckType)
  }, [])

  const setIcons = useCallback((frontIcon: string, backIcon: string, frontDeckType?: string, backDeckType?: string) => {
    frontCardRef.current.setIcon(frontIcon, frontDeckType)
    backCardRef.current.setIcon(backIcon, backDeckType)
  }, [])

  const setDeckType = useCallback((frontDeckType: string, backDeckType: string) => {
    frontCardRef.current.setDeckType(frontDeckType)
    backCardRef.current.setDeckType(backDeckType)
  }, [])

  const setHighlight = useCallback((highlight: boolean) => {
    frontCardRef.current.setHighlight(highlight)
  }, [])

  useImperativeHandle(cardRef, () => ({ setIcon, setDeckType, setHighlight, setIcons }))

  return (
    <Animated.View style={[styles.card, shadow, size, style]}>
      <Animated.View style={[styles.back, { transform: faceTransform }]}>
        <IconCard
          ref={backCardRef}
          style={size}
        />
        <Animated.View
          style={[styles.shadow, { opacity, borderRadius: size.radius }]}/>
      </Animated.View>

      <Animated.View style={[styles.face, { transform: backTransform }]}>
        <IconCard
          ref={frontCardRef}
          style={size}
          supportHighlight={supportHighlight}
          {...props}
        />
        <Animated.View
          style={[styles.shadow, { opacity, borderRadius: size.radius }]}/>
      </Animated.View>
    </Animated.View>
  )
}

export default CardTurn
