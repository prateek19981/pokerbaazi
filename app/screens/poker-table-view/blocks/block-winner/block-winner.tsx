import * as React from 'react'
import { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, TextInput } from 'react-native'
import { BlockWinnerProps, BlockWinnerRef } from './block-winner.props'
import { styles } from './block-winner.styles'
import { Device, hash, sin } from '@utils'
import assets from './block-winner.assets'
import { CustomImage } from '../../../../components/custom-image/custom-image'
import FastImage from 'react-native-fast-image'
import { LottieView } from '@components'
import { AVATAR_BASE_RADIUS } from '../block-player/block-player.styles'

const DEFAULT_PARTICLE_COUNT = 10

const random = (min, max) => Math.round(min - 0.5 + Math.random() * (max - min + 1))
const uniq = (a, key) => {
  const seen = {}
  return a.filter(function(item) {
    const target = item[key]
    return Object.prototype.hasOwnProperty.call(seen, target) ? false : (seen[target] = true)
  })
}

function createAnimatedComponentFrowardingRef<P, S>(Component: React.ComponentClass<P, S>) {
  return forwardRef<React.Component<P, S>, P>((props, ref) => {
    class Wrapper extends React.Component<P, S> {
      render() {
        return <Component {...this.props} ref={ref} />
      }
    }

    const AnimatedWrapper = Animated.createAnimatedComponent(Wrapper)
    // @ts-ignore
    return <AnimatedWrapper {...props} />

  })
}

const AnimatedTextInput = createAnimatedComponentFrowardingRef(TextInput)
const AnimatedCustomImage = Animated.createAnimatedComponent(FastImage)

const Winner: React.FunctionComponent<any> = memo(props => {
  const { duration, particleCount = DEFAULT_PARTICLE_COUNT, meta, abort, progress, blockOpacity } = props

  const { point, visible, amount, isWinTheButton, winTheButtonLottie } = meta

  const isNotWinTheButton = Animated.subtract(1, isWinTheButton)

  const opacity = Animated.multiply(Animated.subtract(1, abort), blockOpacity)
  const animatedPoint = { x: Animated.multiply(point.x, blockOpacity), y: Animated.multiply(point.y, blockOpacity) }

  const timeline = useMemo(
    () =>
      Animated.multiply(
        duration.WINNER_END,
        Animated.multiply(progress, visible),
      ),
    [progress, visible],
  )

  const {
    streaksTopRotate,
    streaksBottomRotate,
    streaksTopScale,
    streaksBottomScale,
    fadeIn,
    fadeInParticles,
    scale,
  } = useMemo(
    () => ({
      streaksTopRotate: timeline.interpolate({
        inputRange: [duration.WINNER_START, duration.WINNER_END],
        outputRange: ['0deg', '120deg'],
      }),
      streaksBottomRotate: timeline.interpolate({
        inputRange: [duration.WINNER_START, duration.WINNER_END],
        outputRange: ['0deg', '-45deg'],
      }),
      streaksTopScale: timeline.interpolate({
        inputRange: [duration.WINNER_START, duration.WINNER_SHOW, duration.WINNER_HIDE, duration.WINNER_END],
        outputRange: [0.65, 1.15, 1.15, 0.65],
      }),
      streaksBottomScale: Animated.multiply(opacity, timeline.interpolate({
        inputRange: [duration.WINNER_START, duration.WINNER_SHOW, duration.WINNER_HIDE, duration.WINNER_END],
        outputRange: [0.65, 1, 1, 0.65],
      })),
      fadeIn: Animated.multiply(opacity, timeline.interpolate({
        inputRange: [duration.WINNER_START, duration.WINNER_SHOW, duration.WINNER_HIDE, duration.WINNER_END],
        outputRange: [0, 1, 1, 0],
      })),
      fadeInParticles: Animated.multiply(opacity, timeline.interpolate({
        inputRange: [duration.WINNER_START, duration.WINNER_SHOW, duration.WINNER_PARTICLES],
        outputRange: [0, 1, 0],
      })),
      scale: timeline.interpolate({
        inputRange: [duration.WINNER_START, duration.WINNER_SHOW],
        outputRange: [0.7, 1],
        extrapolate: 'clamp',
      }),
    }),
    [timeline],
  )

  const particles = useMemo(() => {
    const result = []
    for (let i = 0; i < particleCount; i++) {
      const particleImage = assets.stars[Math.floor(Math.random() * assets.stars.length)]
      const particleDelay = Math.random() * duration.WINNER_PARTICLES * 0.75
      const particleInterval = random(duration.WINNER_PARTICLES * 0.25, duration.WINNER_PARTICLES)
      const particleAngle = (Math.PI * 2 * (i + 1)) / particleCount // + Math.random() * Math.PI / 16 - Math.PI / 8
      const particleMinRadius = 30 // Math.random() * 20
      const particleMaxRadius = 40 + Math.random() * 35
      const startX = Math.cos(particleAngle) * particleMinRadius * Device.tableScale
      const startY = Math.sin(particleAngle) * particleMinRadius * Device.tableScale
      // const deviationValues = [-35, 35]
      // const randomDeviation = deviationValues[Math.floor(Math.random() * (deviationValues.length))]
      const endX = Math.cos(particleAngle) * particleMaxRadius * Device.tableScale
      const endY = Math.sin(particleAngle) * particleMaxRadius * Device.tableScale

      const particlePosition = Animated.modulo(
        Animated.diffClamp(Animated.subtract(timeline, particleDelay), duration.WINNER_START, duration.WINNER_PARTICLES),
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
      const scale = particlePosition.interpolate({
        inputRange: [0, particleInterval * 0.5, particleInterval],
        outputRange: [0, 1 + Math.random() * 1.75, 0],
      })
      const opacity = particlePosition.interpolate({
        inputRange: [0, particleInterval * 0.5, particleInterval],
        outputRange: [0, 1, 0],
      })
      const rotate = particlePosition.interpolate({
        inputRange: [0, particleInterval],
        outputRange: ['0deg', (Math.random() > 0.5 ? 1 : -1) * (Math.random() * 360) + 'deg'],
      })

      const animatedStyles = {
        transform: [
          { translateX: Animated.add(animatedPoint.x, particlePositionX) },
          { translateY: Animated.add(animatedPoint.y, particlePositionY) },
          // { translateX:  },
          // { translateY:  },
          { rotate: rotate },
          { scale: scale },
        ],
        opacity: Animated.multiply(isNotWinTheButton, Animated.multiply(fadeInParticles, opacity)),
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

      result.push(<AnimatedCustomImage key={key} style={[styles.Particle as unknown, animatedStyles]} source={particleImage} />)
    }
    return result
  }, [particleCount, timeline, animatedPoint.x, animatedPoint.y, fadeInParticles])

  const textAnimatedStyles = useMemo(() => {
    // Initial version with linear movement and a delay
    // const animatedValue = easing.outCubic(timeline.interpolate({
    //   inputRange: [duration.WINNER_START, duration.WINNER_END],
    //   outputRange: [0, 1, 1, 0],
    //   extrapolate: 'clamp',
    // }))

    const animatedValue = sin(
      timeline.interpolate({
        inputRange: [duration.WINNER_START, duration.WINNER_SHOW],
        outputRange: [0, Math.PI / 2],

        // Alternative version with a deleay
        // inputRange: [duration.WINNER_START, MAX_TIMELINE * 0.45, MAX_TIMELINE / 2, MAX_TIMELINE * 0.55, MAX_TIMELINE],
        // outputRange: [Math.PI / 8, Math.PI / 2, Math.PI / 2, Math.PI / 2, Math.PI * 7 / 8],

        extrapolate: 'clamp',
      }),
    )

    const translateY = Animated.multiply(animatedValue, -30)

    return [{ scale: animatedValue }, { translateY }]
  }, [timeline])

  const background = useMemo(() => {
    return (
      <>
        <Animated.View
          style={[
            styles.Container,
            {
              zIndex: 1,
              opacity: Animated.multiply(isNotWinTheButton, fadeIn),
              transform: [{ translateX: animatedPoint.x }, { translateY: animatedPoint.y }, { scale: scale }],
            },
          ]}
        >
          <CustomImage source={assets.winnerTopGlow} style={styles.WinnerImage} resizeMode={'contain'} />
        </Animated.View>
        <AnimatedCustomImage
          source={assets.streaksBottom}
          style={[
            styles.WinnerImageAnim as unknown,
            {
              opacity: Animated.multiply(isNotWinTheButton, fadeIn),
              transform: [
                { translateX: animatedPoint.x },
                { translateY: animatedPoint.y },
                { rotate: streaksBottomRotate },
                { scale: streaksBottomScale },
              ],
            },
          ]}
          resizeMode={'contain'}
        />
        <AnimatedCustomImage
          source={assets.streaksTop}
          style={[
            styles.WinnerImageAnim as unknown,
            {
              opacity: Animated.multiply(isNotWinTheButton, fadeIn),
              transform: [
                { translateX: animatedPoint.x },
                { translateY: animatedPoint.y },
                { rotate: streaksTopRotate },
                { scale: streaksTopScale },
              ],
            },
          ]}
          resizeMode={'contain'}
        />
      </>
    )
  }, [fadeIn, animatedPoint.x, animatedPoint.y, scale, streaksBottomRotate, streaksBottomScale, streaksTopScale])

  return (
    <>
      {particles}
      {background}
      <Animated.View
        ref={meta.winTheButtonLottieContainer}
        style={[styles.LottieContainer, {
          opacity: Animated.multiply(isWinTheButton, fadeIn),
          transform: [{ translateX: animatedPoint.x }, { translateY: animatedPoint.y }],
        }]}>
        <LottieView
          loop={true}
          ref={meta.winTheButtonLottie}
          source={assets.winTheButtonLottie}
        />
      </Animated.View>

      <AnimatedTextInput
        ref={amount}
        editable={false}
        underlineColorAndroid={null}
        style={[
          styles.Container,
          styles.AmountText,
          {
            opacity: fadeIn,
            transform: [
              { translateX: animatedPoint.x },
              { translateY: animatedPoint.y },
              // { scale: scale },
              ...textAnimatedStyles,
            ],
          } as unknown,
        ]}
      />
    </>
  )
})

export const BlockWinner: React.FunctionComponent<BlockWinnerProps> = memo(
  forwardRef((props: BlockWinnerProps, ref: Ref<BlockWinnerRef>) => {
    const { points, duration, onStartAnimationStart, onStartAnimationEnd } = props

    const animations = useRef({
      start: null,
    }).current

    const abort = useRef(new Animated.Value(0)).current
    const progress = useRef(new Animated.Value(0)).current

    const metadata = useMemo(
      () =>
        points.winner.map((point, id) => ({
          id,
          point,
          visible: new Animated.Value(0),
          isWinTheButton: new Animated.Value(0),

          amount: { current: null },
          winTheButtonLottie: { current: null },
          winTheButtonLottieContainer: { current: null },
        })),
      [points],
    )

    const reset = () => {
      progress.setValue(0)
      abort.setValue(0)
      metadata.forEach(meta => {
        if (meta.visible) {
          meta.visible.stopAnimation()
          meta.visible.setValue(0)
          meta.isWinTheButton.setValue(0)
          meta.amount.current && meta.amount.current.setNativeProps({ text: `0` })
          if (meta.winTheButtonLottie.current) {
            meta.winTheButtonLottie.current.pause()
            meta.winTheButtonLottie.current.reset()
          }
          meta.winTheButtonLottieContainer.current && meta.winTheButtonLottieContainer.current.setNativeProps({ style: { zIndex: 0 } })
        }
      })
      if (animations.start) {
        animations.start.stop()
        animations.start = null
      }
    }

    const show = (time, winners) => {
      if (!winners.length) {
        return null
      }

      onStartAnimationStart && onStartAnimationStart()
      animations.start && reset()

      uniq(winners, 'seatId').forEach((winner, index) => {
        const meta = metadata[index]
        if (meta) {
          if (winner.isWinTheButton) {
            meta.winTheButtonLottieContainer.current && meta.winTheButtonLottieContainer.current.setNativeProps({ style: { zIndex: 2 } })
            meta.isWinTheButton.setValue(1)
            meta.winTheButtonLottie.current && meta.winTheButtonLottie.current.play()
          }
          points.shiftPoint(winner.seatId, meta.point)
          if (meta.amount.current && winner.winnerProfit) {
            meta.amount.current.setNativeProps({
              text: [0, '0', '0BB'].includes(winner.winnerProfit) ? '' : `+${winner.winnerProfit}`
            })
          }
          meta.visible.setValue(1)
        }
      })

      if (time < duration.WINNER_END) {
        time > 0 && progress.setValue(time / duration.WINNER_END)
        animations.start = Animated.timing(progress, {
          toValue: 1,
          duration: duration.WINNER_END - time,
          useNativeDriver: true,
        })
        animations.start.start(({ finished }) => {
          animations.start = null
          onStartAnimationEnd && onStartAnimationEnd()
          finished && reset()
        })
      }
    }

    // Only used in storybook
    const hide = (time: number) => {
      const WINNING_HIDE_DURATION = duration.WINNER_END - duration.WINNER_HIDE
      if (animations.start && time < WINNING_HIDE_DURATION) {
        time > 0 && abort.setValue(time / duration.WINNER_END)
        Animated.timing(abort, {
          toValue: 1,
          duration: WINNING_HIDE_DURATION - time,
          useNativeDriver: true,
        }).start(({ finished }) => {
          finished && reset()
        })
      }
    }

    useImperativeHandle(ref, () => ({ show, hide, reset }))

    const components = metadata.map(meta => (
      <Winner
        duration={duration}
        key={meta.id}
        meta={meta}
        abort={abort}
        progress={progress}
        blockOpacity={points.seatOpacity}
      />
    ))

    return <>{components}</>
  })
)
