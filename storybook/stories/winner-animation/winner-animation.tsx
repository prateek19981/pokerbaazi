import * as React from 'react'
import { forwardRef, memo, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated } from 'react-native'
import WinnerAnimationProps from './winner-animation.props'
import { styles } from './winner-animation.styles'
import { hash } from '@utils'

// Images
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

const DEFAULT_PARTICLE_COUNT = 20

export const WinnerAnimation: React.FunctionComponent<WinnerAnimationProps> = memo(
  forwardRef((props, ref) => {
    const { position, particleCount = DEFAULT_PARTICLE_COUNT } = props

    const animation = useRef(new Animated.Value(MIN_RANGE)).current

    const particles = useMemo(() => {
      const result = []
      for (let i = 0; i < particleCount; i++) {
        const particleImage = stars[Math.floor(Math.random() * stars.length)]
        const particleDelay = Math.random() * 0.2
        const particleInterval = (Math.random() * 0.8) / 4
        const particleAngle = Math.random() * Math.PI * 2
        const particleMinRadius = Math.random() * 25
        const particleMaxRadius = Math.random() * 60
        const startX = Math.cos(particleAngle) * particleMinRadius
        const startY = Math.sin(particleAngle) * particleMinRadius
        const endX = Math.cos(particleAngle) * particleMaxRadius
        const endY = Math.sin(particleAngle) * particleMaxRadius

        const particlePosition = Animated.modulo(
          Animated.diffClamp(Animated.subtract(animation, particleDelay), MIN_RANGE, MAX_RANGE),
          particleInterval,
        )
        const particlePositionX = particlePosition.interpolate({
          inputRange: [0, particleInterval],
          outputRange: [startX, endX],
        })
        const particlePositionY = particlePosition.interpolate({
          inputRange: [0, particleInterval],
          outputRange: [startY, endY],
        })
        const transform = {
          transform: [{ translateX: particlePositionX }, { translateY: particlePositionY }],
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

        result.push(<Animated.Image key={key} style={[styles.Particle, transform]} source={particleImage} />)
      }
      return result
    }, [])

    useImperativeHandle(ref, () => ({
      startWinnerAnimation(amount, index) {
        // console.log('Calling startWinnerAnimation: ', amount, index)
        Animated.timing(animation, {
          toValue: MAX_RANGE,
          duration: 5000,
          useNativeDriver: true,
        }).start(({ finished }) => {
          animation.setValue(0)
          // console.log('Finished animation? ', finished)
        })
      },
    }))

    return (
      <Animated.View style={[styles.Container, { transform: position.getTranslateTransform() }]}>
        <Animated.Image style={styles.CloudBlob} source={cloudBlob1} />
        <Animated.Image style={styles.CloudBlob} source={cloudBlob2} />
        <Animated.Image style={styles.CloudBlob} source={cloudBlob3} />
        {particles}
      </Animated.View>
    )
  }),
)
