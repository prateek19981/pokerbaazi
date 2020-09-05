import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useMemo, useState } from 'react'
import { Animated, Image } from 'react-native'
import AnimationWinnerProps from './animation-winner.props'
import { styles } from './animation-winner.styles'
import { easing, hash } from '@utils'
import images from './animation-winner.images'

import get from 'lodash/get'
import isNumber from 'lodash/isNumber'

const MIN_RANGE = 0
const MAX_RANGE = 5000
const DURATION = 5000

const DEFAULT_PARTICLE_COUNT = 30

const Winner: React.FunctionComponent<any> = memo((props) => {
  const { particleCount = DEFAULT_PARTICLE_COUNT, visible, amount, point } = props

  const {
    streaksBottomRotate,
    streaksTopScale,
    streaksBottomScale,
    fadeIn,
    fadeInParticles,
    scale,
  } = useMemo(() => ({
    streaksBottomRotate: visible.interpolate({
      inputRange: [MIN_RANGE, MAX_RANGE],
      outputRange: ['0deg', '-50deg'],
    }),
    streaksTopScale: visible.interpolate({
      inputRange: [MIN_RANGE, MAX_RANGE * 0.2, MAX_RANGE * 0.4, MAX_RANGE * 0.6, MAX_RANGE * 0.9, MAX_RANGE],
      outputRange: [0, 0.9, 1, 0.9, 1.15, 0],
    }),
    streaksBottomScale: visible.interpolate({
      inputRange: [MIN_RANGE, MAX_RANGE * 0.2, MAX_RANGE * 0.4, MAX_RANGE * 0.6, MAX_RANGE * 0.9, MAX_RANGE],
      outputRange: [1, 0.9, 1.15, 1.1, 0.9, 1],
    }),
    fadeIn: visible.interpolate({
      inputRange: [MIN_RANGE, MAX_RANGE * 0.1, MAX_RANGE * 0.9, MAX_RANGE],
      outputRange: [0, 1, 1, 0]
    }),
    fadeInParticles: visible.interpolate({
      inputRange: [MIN_RANGE, MAX_RANGE * 0.1, MAX_RANGE * 0.9, MAX_RANGE],
      outputRange: [0, 1, 1, 0]
    }),
    scale: visible.interpolate({
      inputRange: [MIN_RANGE, MAX_RANGE * 0.1, MAX_RANGE * 0.9, MAX_RANGE],
      outputRange: [0.7, 1, 1, 0.7]
    })
  }), [visible])

  const particles = useMemo(() => {
    const result = []
    for (let i = 0; i < particleCount; i++) {
      const particleImage = images.stars[Math.floor(Math.random() * images.stars.length)]
      const particleDelay = Math.random() * MAX_RANGE * 0.2
      const particleInterval = Math.random() * MAX_RANGE * 0.8
      const particleAngle = Math.random() * Math.PI * 2
      const particleMinRadius = Math.random() * 25
      const particleMaxRadius = Math.random() * 80
      const startX = 5
      const startY = 5
      const deviationValues = [-35, 35]
      const randomDeviation = deviationValues[Math.floor(Math.random() * (deviationValues.length))]
      const endX = Math.cos(particleAngle) * particleMaxRadius + randomDeviation
      const endY = Math.sin(particleAngle) * particleMaxRadius + randomDeviation

      const particlePosition = Animated.modulo(Animated.diffClamp(Animated.subtract(visible, particleDelay), MIN_RANGE, MAX_RANGE),
        particleInterval)
      const particlePositionX = particlePosition.interpolate({
        inputRange: [0, particleInterval],
        outputRange: [startX, endX],
      })
      const particlePositionY = particlePosition.interpolate({
        inputRange: [0, particleInterval],
        outputRange: [startY, endY],
      })

      const blinking = particlePosition.interpolate({
        inputRange: [0, particleInterval * 0.5, particleInterval],
        outputRange: [0, 1, 0]
      })

      const animatedStyles = {
        transform: [
          { translateX: point.x },
          { translateY: point.y },
          { translateX: particlePositionX },
          { translateY: particlePositionY },
          { scale: blinking }
        ],
        opacity: Animated.multiply(fadeInParticles, blinking)
      }

      const key = hash(
        particleDelay +
          '-' +
          particleInterval +
          '-' +
          particleAngle +
          '-' +
          particleMinRadius +
          '-' +
          particleMaxRadius,
      )

      result.push(<Animated.Image key={key} style={[
        styles.Particle, animatedStyles
      ]} source={particleImage} />)
    }
    return result
  }, [visible, fadeInParticles, particleCount, point.x, point.y])

  const textAnimatedStyles = useMemo(() => {
    const animatedValue = easing.outCubic(visible.interpolate({
      inputRange: [MIN_RANGE, MAX_RANGE * 0.1, MAX_RANGE * 0.9, MAX_RANGE],
      outputRange: [0, 1, 1, 0],
      extrapolate: 'clamp'
    }))

    const translateY = Animated.multiply(animatedValue, 50)

    return [
      { scale: animatedValue },
      { translateY }
    ]
  }, [visible])

  const background = useMemo(() => {
    return (
      <>
        <Animated.View style={[
          styles.Container,
          {
            zIndex: 3,
            opacity: fadeIn,
            transform: [
              { translateX: point.x },
              { translateY: point.y },
              { scale: scale },
            ]
          }]}>
          <Image
            source={images.winnerBottomGlow}
            style={styles.WinnerImage}
            resizeMode={'contain'}
          />
          <Image
            source={images.winnerMidGlow}
            style={styles.WinnerImage}
            resizeMode={'contain'}
          />
          <Image
            source={images.winnerTopGlow}
            style={styles.WinnerImage}
            resizeMode={'contain'}
          />
        </Animated.View>
        <Animated.Image
          source={images.streaksBottom}
          style={[styles.WinnerImageAnim,
            {
              opacity: fadeIn,
              transform: [
                { translateX: point.x },
                { translateY: point.y },
                { rotate: streaksBottomRotate },
                { scale: streaksBottomScale }]
            }]}
          resizeMode={'contain'}
        />
        <Animated.Image
          source={images.streaksTop}
          style={[styles.WinnerImageAnim, {
            opacity: fadeIn,
            transform: [
              { translateX: point.x },
              { translateY: point.y },
              { rotate: streaksBottomRotate },
              { scale: streaksTopScale }
            ]
          }]}
          resizeMode={'contain'}
        />
      </>
    )
  }, [fadeIn, point.x, point.y, scale, streaksBottomRotate, streaksBottomScale, streaksTopScale])

  return (
    <>
      {particles}
      {background}
      <Animated.Text
        style={[styles.Container, styles.AmountText,
          {
            opacity: fadeIn,
            transform: [
              { translateX: point.x },
              { translateY: point.y },
              { scale: scale },
              ...textAnimatedStyles
            ]
          }]}
      >
        { amount }
      </Animated.Text>
    </>
  )
})

export const AnimationWinner: React.FunctionComponent<AnimationWinnerProps> = memo(
  forwardRef((props, ref) => {
    const { points } = props
    const [amounts, setAmounts] = useState([])

    const metadata = useMemo(() => points.winner.map(
      (point, id) => ({
        id,
        point,
        visible: new Animated.Value(0)
      })), [points])

    const reset = () => {
      metadata.forEach((meta) => {
        if (meta.visible) {
          meta.visible.stopAnimation()
          meta.visible.setValue(0)
        }
      })
      setAmounts([])
    }

    const start = (time, winners) => {
      const anims = []
      const newAmount = [...amounts]
      winners.forEach((winner, index) => {
        const meta = get(metadata, index)
        if (meta) {
          points.shiftPoint(winner.seatId, meta.point)
          newAmount[meta.id] = winner.amount
          if (isNumber(time) && time < DURATION) {
            meta.visible.setValue(MAX_RANGE * (time / DURATION))
            anims.push(
              Animated.timing(meta.visible, {
                toValue: MAX_RANGE,
                duration: Math.max(DURATION - time, 0),
                useNativeDriver: true,
              })
            )
          }
        }
      })
      setAmounts(newAmount)
      requestAnimationFrame(() => {
        Animated.parallel(anims).start()
      })
    }

    useImperativeHandle(ref, () => ({ start, reset }))

    const components = useMemo(() => {
      return metadata.map((meta) => {
        const amount = get(amounts, meta.id, 0)
        return (
          <Winner
            key={meta.id}
            point={meta.point}
            visible={meta.visible}
            amount={amount}
          />
        )

      })
    }, [metadata, amounts])

    return (<>{components}</>)
  })
)
