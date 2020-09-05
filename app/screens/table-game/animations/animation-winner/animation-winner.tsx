import * as React from 'react'
import { forwardRef, memo, useEffect, useCallback, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Image } from 'react-native'
import AnimationWinnerProps from './animation-winner.props'
import { styles } from './animation-winner.styles'
import { easing, hash } from '@utils'

const cloudBlob1 = require('./assets/cloud-blob-1.png')
const cloudBlob2 = require('./assets/cloud-blob-2.png')
const cloudBlob3 = require('./assets/cloud-blob-3.png')
const streaksBottom = require('./assets/streaks-bottom.png')
const streaksTop = require('./assets/streaks-top.png')
const winnerBottomGlow = require('./assets/winner-bottom-glow.png')
const winnerMidGlow = require('./assets/winner-mid-glow.png')
const winnerTopGlow = require('./assets/winner-top-glow.png')

const stars = [
  require('./assets/star-1.png'),
  require('./assets/star-2.png'),
  require('./assets/star-3.png'),
  require('./assets/star-4.png'),
  require('./assets/star-5.png'),
  require('./assets/star-6.png'),
]

const MIN_RANGE = 0
const MAX_RANGE = 5000
const DURATION = 5000

const DEFAULT_PARTICLE_COUNT = 30

export const AnimationWinner: React.FunctionComponent<AnimationWinnerProps> = memo(
  forwardRef((props, ref) => {
    const { particleCount = DEFAULT_PARTICLE_COUNT, userPositions, onAnimationStart = null, onAnimationEnd = null } = props
    const [winnerOptions, setWinnerOptions] = useState({
      amount: 0,
      userPositionId: 0,
      time: 0,
      startAnimationFrom: 0
    })
    const self = useRef({
      loaded: false,
    }).current

    const animation = useRef(new Animated.Value(winnerOptions.startAnimationFrom)).current

    const {
      streaksBottomRotate,
      streaksTopScale,
      streaksBottomScale,
      fadeIn,
      fadeInParticles,
      scale,
    } = useMemo(() => ({
      streaksBottomRotate: animation.interpolate({
        inputRange: [MIN_RANGE, MAX_RANGE],
        outputRange: ['0deg', '-50deg'],
      }),
      streaksTopScale: animation.interpolate({
        inputRange: [MIN_RANGE, MAX_RANGE * 0.2, MAX_RANGE * 0.4, MAX_RANGE * 0.6, MAX_RANGE * 0.9, MAX_RANGE],
        outputRange: [0, 0.9, 1, 0.9, 1.15, 0],
      }),
      streaksBottomScale: animation.interpolate({
        inputRange: [MIN_RANGE, MAX_RANGE * 0.2, MAX_RANGE * 0.4, MAX_RANGE * 0.6, MAX_RANGE * 0.9, MAX_RANGE],
        outputRange: [1, 0.9, 1.15, 1.1, 0.9, 1],
      }),
      fadeIn: animation.interpolate({
        inputRange: [MIN_RANGE, MAX_RANGE * 0.1, MAX_RANGE * 0.9, MAX_RANGE],
        outputRange: [0, 1, 1, 0]
      }),
      fadeInParticles: animation.interpolate({
        inputRange: [MIN_RANGE, MAX_RANGE * 0.1, MAX_RANGE * 0.9, MAX_RANGE],
        outputRange: [0, 1, 1, 0]
      }),
      scale: animation.interpolate({
        inputRange: [MIN_RANGE, MAX_RANGE * 0.1, MAX_RANGE * 0.9, MAX_RANGE],
        outputRange: [0.7, 1, 1, 0.7]
      })
    }), [animation])

    const particles = useMemo(() => {
      const result = []
      for (let i = 0; i < particleCount; i++) {
        const particleImage = stars[Math.floor(Math.random() * stars.length)]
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

        const particlePosition = Animated.modulo(Animated.diffClamp(Animated.subtract(animation, particleDelay), MIN_RANGE, MAX_RANGE),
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
            { translateX: particlePositionX },
            { translateY: particlePositionY },
            { scale: blinking }
          ],
          opacity: blinking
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

        result.push(<Animated.Image key={key} style={[styles.Particle, animatedStyles]} source={particleImage} />)
      }
      return result
    }, [animation, particleCount])

    const reset = () => {
      if (animation) {
        animation.stopAnimation()
        animation.setValue(0)
      }
    }

    useImperativeHandle(ref, () => ({
      startWinnerAnimation(time, userPositionId, amount) {
        setWinnerOptions({
          amount,
          userPositionId,
          time,
          startAnimationFrom: time
        })
      },
      reset,
    }))

    const winnerAnimation = useCallback(() => {
      onAnimationStart && onAnimationStart()
      Animated.timing(animation, {
        toValue: MAX_RANGE,
        duration: Math.max(DURATION - winnerOptions.time, 0),
        useNativeDriver: true,
      }).start(({ finished }) => {
        animation.setValue(0)
        onAnimationEnd && onAnimationEnd()
      })
    }, [animation, onAnimationEnd, onAnimationStart, winnerOptions.time])

    useEffect(() => {
      if (self.loaded) {
        winnerAnimation()
      } else {
        self.loaded = true
      }
    }, [self, winnerOptions, winnerAnimation])

    const textAnimatedStyles = useMemo(() => {
      const animatedValue = easing.outCubic(animation.interpolate({
        inputRange: [MIN_RANGE, MAX_RANGE * 0.1, MAX_RANGE * 0.9, MAX_RANGE],
        outputRange: [0, 1, 1, 0],
        extrapolate: 'clamp'
      }))

      const translateY = Animated.multiply(animatedValue, 50)

      return ({
        transform: [
          { scale: animatedValue },
          { translateY }
        ],
      })
    }, [animation])

    const background = useMemo(() => {
      return (
        <>
          <Image
            source={winnerBottomGlow}
            style={styles.WinnerImage}
            resizeMode={'contain'}
          />
          <Image
            source={winnerMidGlow}
            style={styles.WinnerImage}
            resizeMode={'contain'}
          />
          <Image
            source={winnerTopGlow}
            style={styles.WinnerImage}
            resizeMode={'contain'}
          />
          <Animated.Image
            source={streaksBottom}
            style={[styles.WinnerImage,
              {
                transform: [
                  { rotate: streaksBottomRotate },
                  { scale: streaksBottomScale }]
              }]}
            resizeMode={'contain'}
          />
          <Animated.Image
            source={streaksTop}
            style={[styles.WinnerImage, {
              transform: [
                { rotate: streaksBottomRotate },
                { scale: streaksTopScale }
              ]
            }]}
            resizeMode={'contain'}
          />
        </>
      )
    }, [streaksBottomRotate, streaksBottomScale, streaksTopScale])

    return (
      <Animated.View style={[
        styles.Container,
        {
          opacity: fadeIn,
          transform: [
            { translateX: userPositions[winnerOptions.userPositionId].x },
            { translateY: userPositions[winnerOptions.userPositionId].y },
            { scale: scale },
          ]
        }]}>
        {background}
        <Animated.View style={{ opacity: fadeInParticles }}>
          {particles}
        </Animated.View>
        <Animated.Text
          style={[styles.AmountText, textAnimatedStyles]}
        >
          {winnerOptions.amount}
        </Animated.Text>
      </Animated.View>

    )
  })
)
