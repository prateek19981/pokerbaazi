import * as React from 'react'
import { forwardRef, memo, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { View, Animated, Text } from 'react-native'
import WinnerAnimationProps from './winner-animation.props'
import { styles } from './winner-animation.styles'
import { hash } from '@utils'
import images from './assets'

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
const MAX_RANGE = 1

const DEFAULT_PARTICLE_COUNT = 30

export const WinnerAnimation: React.FunctionComponent<WinnerAnimationProps> = memo(
  forwardRef((props, ref) => {
    const { position, particleCount = DEFAULT_PARTICLE_COUNT } = props
    const [winnerOptions, setWinnerOptions] = useState({
      amount: 0,
      index: 0,
      duration: 0
    })
    const loaded = useRef(false)

    const animation = useRef(new Animated.Value(MIN_RANGE)).current

    const streaksTopRotate = animation.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '80deg'],
    })
    const streaksBottomRotate = animation.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '-50deg'],
    })

    const streaksTopScale = animation.interpolate({
      inputRange: [0, 0.2, 0.4, 0.6, 0.9, 1],
      outputRange: [1, 0.9, 1, 0.9, 1.15, 0],
    })
    const streaksBottomScale = animation.interpolate({
      inputRange: [0, 0.2, 0.4, 0.6, 0.9, 1],
      outputRange: [1, 0.9, 1.15, 1.1, 0.9, 0],
    })

    const fadeIn = animation.interpolate({
      inputRange: [0, 0.1, 0.95, 1],
      outputRange: [0.7, 1, 1, 0.7]
    })

    const scale = animation.interpolate({
      inputRange: [0, 0.1, 0.95, 1],
      outputRange: [0.7, 1, 1, 0.7]
    })

    const amountTranslateY = animation.interpolate({
      inputRange: [0, 0.1, 0.9, 1],
      outputRange: [0, -50, -50, 0],
    })

    const particles = useMemo(() => {
      const result = []
      for (let i = 0; i < particleCount; i++) {
        const particleImage = stars[Math.floor(Math.random() * stars.length)]
        const particleDelay = Math.random() * 0.2
        const particleInterval = (Math.random() * 0.8)
        const particleAngle = Math.random() * Math.PI * 2
        const particleMinRadius = Math.random() * 25
        const particleMaxRadius = Math.random() * 50
        const startX = Math.cos(particleAngle) * particleMinRadius
        const startY = Math.sin(particleAngle) * particleMinRadius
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
          transform: [{ translateX: particlePositionX }, { translateY: particlePositionY }, { scale: blinking }],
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
    }, [])

    useImperativeHandle(ref, () => ({
      startWinnerAnimation(amount, index, duration) {
        setWinnerOptions({
          amount,
          index,
          duration
        })
      },
    }))

    const winnerAnimation = () => {
      Animated.timing(animation, {
        toValue: MAX_RANGE,
        duration: winnerOptions.duration,
        useNativeDriver: true,
      }).start(({ finished }) => {
        animation.setValue(0)
      })
    }

    useEffect(() => {
      if (loaded.current) {
        winnerAnimation()
      } else {
        loaded.current = true
      }
    }, [winnerOptions])

    return (
      <View>
        <Animated.View style={[styles.Container,
          {
            opacity: fadeIn,
            transform: [
              { scale: scale },
              { translateX: position.x },
              { translateY: position.y }
            ]
          }]}>
          <Animated.Image source={winnerBottomGlow} style={styles.WinnerImage} resizeMode={'contain'}
          />
          <Animated.Image source={winnerMidGlow} style={styles.WinnerImage} resizeMode={'contain'}
          />
          <Animated.Image source={winnerTopGlow} style={styles.WinnerImage} resizeMode={'contain'}
          />
          <Animated.Image source={streaksBottom} style={[styles.WinnerImage,
            { transform: [{ rotate: streaksBottomRotate }, { scale: streaksBottomScale }] }]} resizeMode={'contain'} />
          <Animated.Image
            source={streaksTop}
            style={[styles.WinnerImage, { transform: [{ rotate: streaksBottomRotate }, { scale: streaksTopScale }] }]}
            resizeMode={'contain'}
          />
          {particles}
        </Animated.View>
        <View style={styles.AmountTextContainer}>
          <Animated.Text
            style={[
              styles.AmountText,
              { opacity: fadeIn },
              {
                transform: [{ scale: scale }, { translateY: amountTranslateY }],
              },
            ]}
          ></Animated.Text>
        </View>
      </View>
    )
  })
)
