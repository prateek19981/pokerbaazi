import * as React from 'react'
import { forwardRef, memo, Ref, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Image, TextInput } from 'react-native'
import { BlockWinnerProps, BlockWinnerRef } from './block-winner.props'
import { styles } from './block-winner.styles'
import { convertNumberToCommasKLC, Device, hash, isNumber, useAnimatedValue, useRequestAnimationFrames } from '@utils'
import AnimatedMath from 'react-native-animated-math'
import images from './block-winner.images'

const DEFAULT_PARTICLE_COUNT = 10
const WINNING_SHOW_DURATION = 5000
const WINNING_HIDE_DURATION = 250
const STEPS = {
  START: 0,
  PARTICLES_START: 1000,
  PARTICLES_END: 2000,
  END: WINNING_SHOW_DURATION
}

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
        return <Component {...this.props} ref={ref}/>
      }
    }

    const AnimatedWrapper = Animated.createAnimatedComponent(Wrapper)
    // @ts-ignore
    return <AnimatedWrapper {...props} />

  })
}

const AnimatedTextInput = createAnimatedComponentFrowardingRef(TextInput)

const Winner: React.FunctionComponent<any> = memo((props) => {
  const { particleCount = DEFAULT_PARTICLE_COUNT, abort, visible, amount, progress, point } = props
  const timeline = useMemo(() =>
    Animated.multiply(
      WINNING_SHOW_DURATION,
      Animated.multiply(progress, Animated.multiply(visible, Animated.subtract(1, abort)))
    ), [progress, visible])
  const {
    streaksTopRotate,
    streaksBottomRotate,
    streaksTopScale,
    streaksBottomScale,
    fadeIn,
    fadeInText,
    fadeInParticles,
    scale,
  } = useMemo(() => ({
    streaksTopRotate: timeline.interpolate({
      inputRange: [STEPS.START, STEPS.END],
      outputRange: ['0deg', '120deg'],
    }),
    streaksBottomRotate: timeline.interpolate({
      inputRange: [STEPS.START, STEPS.END],
      outputRange: ['0deg', '-45deg'],
    }),
    streaksTopScale: timeline.interpolate({
      // inputRange: [STEPS.START, MAX_RANGE * 0.2, MAX_RANGE * 0.4, MAX_RANGE * 0.6, MAX_RANGE * 0.8, MAX_RANGE],
      // outputRange: [0, 1.25, 0.85, 1.15, 0.85, 0],
      inputRange: [STEPS.START, STEPS.END * 0.5, STEPS.END],
      outputRange: [0.65, 1.15, 0.65],
    }),
    streaksBottomScale: timeline.interpolate({
      // inputRange: [STEPS.START, MAX_RANGE * 0.2, MAX_RANGE * 0.4, MAX_RANGE * 0.6, MAX_RANGE * 0.9, MAX_RANGE],
      // outputRange: [1, 0.9, 1.15, 1.1, 0.9, 1],
      inputRange: [STEPS.START, STEPS.PARTICLES_START, STEPS.END * 0.9, STEPS.END],
      outputRange: [0.65, 1, 1, 0.65],
    }),
    fadeIn: timeline.interpolate({
      inputRange: [STEPS.START, STEPS.PARTICLES_START, STEPS.END * 0.9, STEPS.END],
      outputRange: [0, 1, 1, 0],
    }),
    fadeInText: timeline.interpolate({
      inputRange: [STEPS.START, STEPS.PARTICLES_START, STEPS.END * 0.9, STEPS.END],
      outputRange: [0, 1, 1, 0],
    }),
    fadeInParticles: timeline.interpolate({
      inputRange: [STEPS.START, STEPS.PARTICLES_START, STEPS.PARTICLES_END],
      outputRange: [0, 1, 0],
    }),
    scale: timeline.interpolate({
      inputRange: [STEPS.START, STEPS.END * 0.2, STEPS.END * 0.9, STEPS.END],
      outputRange: [0.7, 1, 1, 0.7],
    }),
  }), [timeline])

  const particles = useMemo(() => {
    const result = []
    for (let i = 0; i < particleCount; i++) {
      const particleImage = images.stars[Math.floor(Math.random() * images.stars.length)]
      const particleDelay = Math.random() * STEPS.PARTICLES_END * 0.75
      const particleInterval = random(STEPS.PARTICLES_END * 0.25, STEPS.PARTICLES_END)
      const particleAngle = Math.PI * 2 * (i + 1) / particleCount // + Math.random() * Math.PI / 16 - Math.PI / 8
      const particleMinRadius = 30 // Math.random() * 20
      const particleMaxRadius = 40 + Math.random() * 35
      const startX = Math.cos(particleAngle) * particleMinRadius * Device.tableScale
      const startY = Math.sin(particleAngle) * particleMinRadius * Device.tableScale
      // const deviationValues = [-35, 35]
      // const randomDeviation = deviationValues[Math.floor(Math.random() * (deviationValues.length))]
      const endX = Math.cos(particleAngle) * particleMaxRadius * Device.tableScale
      const endY = Math.sin(particleAngle) * particleMaxRadius * Device.tableScale

      const particlePosition = Animated.modulo(Animated.diffClamp(Animated.subtract(timeline, particleDelay), STEPS.START, STEPS.PARTICLES_END),
        particleInterval)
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
          { translateX: Animated.add(point.x, particlePositionX) },
          { translateY: Animated.add(point.y, particlePositionY) },
          // { translateX:  },
          // { translateY:  },
          { rotate: rotate },
          { scale: scale },
        ],
        opacity: Animated.multiply(fadeInParticles, opacity),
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
        styles.Particle, animatedStyles,
      ]} source={particleImage}/>)
    }
    return result
  }, [particleCount, timeline, point.x, point.y, fadeInParticles])

  const textAnimatedStyles = useMemo(() => {
    // Initial version with linear movement and a delay
    // const animatedValue = easing.outCubic(timeline.interpolate({
    //   inputRange: [STEPS.START, STEPS.END],
    //   outputRange: [0, 1, 1, 0],
    //   extrapolate: 'clamp',
    // }))

    const animatedValue = AnimatedMath.sin(timeline.interpolate({

      inputRange: [STEPS.START, STEPS.END * 0.2, STEPS.END * 0.9, WINNING_SHOW_DURATION],
      outputRange: [0, Math.PI / 2, Math.PI / 2, Math.PI],

      // Alternative version with a deleay
      // inputRange: [STEPS.START, MAX_TIMELINE * 0.45, MAX_TIMELINE / 2, MAX_TIMELINE * 0.55, MAX_TIMELINE],
      // outputRange: [Math.PI / 8, Math.PI / 2, Math.PI / 2, Math.PI / 2, Math.PI * 7 / 8],

      extrapolate: 'clamp',
    }))

    const translateY = Animated.multiply(animatedValue, -30)

    return [
      { scale: animatedValue },
      { translateY },
    ]
  }, [timeline])

  const background = useMemo(() => {
    return (
      <>
        <Animated.View style={[
          styles.Container,
          {
            zIndex: 1,
            opacity: fadeIn,
            transform: [
              { translateX: point.x },
              { translateY: point.y },
              { scale: scale },
            ],
          }]}>
          {/* <Image */}
          {/*  source={images.winnerBottomGlow} */}
          {/*  style={styles.WinnerImage} */}
          {/*  resizeMode={'contain'} */}
          {/* /> */}
          {/* <Image */}
          {/*  source={images.winnerMidGlow} */}
          {/*  style={styles.WinnerImage} */}
          {/*  resizeMode={'contain'} */}
          {/* /> */}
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
                { scale: streaksBottomScale }],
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
              { rotate: streaksTopRotate },
              { scale: streaksTopScale },
            ],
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
      <AnimatedTextInput
        ref={amount}
        editable={false}
        style={[
          styles.Container,
          styles.AmountText, // @ts-ignore
          {
            opacity: fadeInText,
            transform: [
              { translateX: point.x },
              { translateY: point.y },
              // { scale: scale },
              ...textAnimatedStyles,
            ],
          }]}
      />
    </>
  )
})

export const BlockWinner: React.FunctionComponent<BlockWinnerProps> = memo(forwardRef((props: BlockWinnerProps, ref: Ref<BlockWinnerRef>) => {
  const {
    points,
    onStartAnimationStart,
    onStartAnimationEnd,
  } = props

  const animations = useRef({
    start: null
  }).current

  const abort = useAnimatedValue(0)
  const progress = useAnimatedValue(0)
  const animationRequests = useRequestAnimationFrames()
  const metadata = useMemo(() => points.winner.map(
    (point, id) => ({
      id,
      point,
      visible: new Animated.Value(0),
      amount: {
        current: null,
      },
    })), [points])

  const reset = () => {
    progress.setValue(0)
    abort.setValue(0)
    metadata.forEach((meta) => {
      if (meta.visible) {
        meta.visible.stopAnimation()
        meta.visible.setValue(0)
        meta.amount.current &&
        meta.amount.current.setNativeProps({ text: `0` })
      }
    })
    if (animations.start) {
      animations.start.stop()
      animations.start = null
      animationRequests.clear('start')
    }
  }

  const show = (time, winners) => {
    onStartAnimationStart && onStartAnimationStart()
    animations.start && reset()

    uniq(winners, 'seatId').forEach((winner, index) => {
      const meta = metadata[index]
      if (meta) {
        points.shiftPoint(winner.seatId, meta.point)
        meta.amount.current &&
        meta.amount.current.setNativeProps({ text: `+${convertNumberToCommasKLC(winner.profit, false, false, false)}` })
        meta.visible.setValue(1)
      }
    })

    animationRequests.create('show', () => {
      if (time < WINNING_SHOW_DURATION) {
        time > 0 && progress.setValue(time / WINNING_SHOW_DURATION)
        animations.start = Animated.timing(progress, {
          toValue: 1,
          duration: WINNING_SHOW_DURATION - time,
          useNativeDriver: true
        })
        animations.start.start(({ finished }) => {
          animations.start = null
          animationRequests.clear('show')
          onStartAnimationEnd && onStartAnimationEnd()
          finished && reset()
        })
      }
    })
  }

  const hide = (time) => {
    if (animations.start && time < WINNING_HIDE_DURATION) {
      animationRequests.create('hide', () => {
        time > 0 && abort.setValue(time / WINNING_SHOW_DURATION)
        Animated.timing(abort, {
          toValue: 1,
          duration: WINNING_HIDE_DURATION - time,
          useNativeDriver: true
        }).start(({ finished }) => {
          finished && reset()
        })
      })
    }
  }

  useImperativeHandle(ref, () => ({ reset, show, hide }))

  const components = metadata.map((meta) => (
    <Winner
      key={meta.id}
      abort={abort}
      point={meta.point}
      progress={progress}
      visible={meta.visible}
      amount={meta.amount}
    />
  ))

  return (<>{components}</>)
}))
