import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useMemo, useRef } from 'react'
import { Animated, Easing, Image, TextInput, Text, View } from 'react-native'
import images from './block-timing.images'
import { styles } from './block-timing.styles'
import { PlayerPoints } from '../../import/use-game-points'

interface Props {
  ref?: Ref<{ showTiming: any, abort: any }>,
  points: PlayerPoints
  onShowAnimationStart?: () => void
  onShowAnimationEnd?: () => void
}

export const BlockTiming: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const {
    points,
    onShowAnimationStart,
    onShowAnimationEnd,
  } = props
  const position = points.timing[0]
  const psitionId = useRef<number>(0)

  const anim = useMemo(() => {
    const ms = new Animated.Value(0)
    const progress = new Animated.Value(0)
    const timing = Animated.multiply(ms, progress)

    const wrap = -30
    const seconds = Animated.subtract(Animated.divide(ms, 1000), Animated.divide(timing, 1000))
    const s1 = Animated.multiply(wrap, Animated.divide(Animated.subtract(seconds, Animated.modulo(seconds, 10)), 10))
    const s2 = Animated.multiply(wrap, Animated.subtract(Animated.modulo(seconds, 10), Animated.modulo(seconds, 1)))

    const rotate = Animated.modulo(Animated.multiply(timing, Animated.multiply(progress, progress)), 1000).interpolate({
      inputRange: [0, 1000],
      outputRange: ["0deg", "360deg"]
    })
    const start = timing.interpolate({
      inputRange: [0, 100],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    })

    const end = Animated.subtract(ms, timing).interpolate({
      inputRange: [0, 500],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    })

    const opacity = Animated.multiply(start, end).interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
    })

    const scale = end.interpolate({
      inputRange: [0, 1],
      outputRange: [3, 1],
      extrapolate: 'clamp'
    })

    return {
      progress,
      s1: {
        transform: [
          { translateY: s1 },
        ]
      },
      s2: {
        transform: [
          { translateY: s2 },
        ]
      },
      rotate,
      start,
      end,
      opacity,
      ms,
      timing,
      scale,
    }
  }, [])

  const abort = () => {
    anim.progress.setValue(0)
    anim.ms.setValue(0)
  }

  const shiftPoint = (userPositionId) => {
    psitionId.current = userPositionId
    points.shiftPoint(userPositionId, position)
  }

  const showTiming = (time, userPositionId, seconds) => {
    const DURATION = seconds * 1000
    onShowAnimationStart && onShowAnimationStart()
    if (userPositionId !== psitionId.current) {
      abort()
      shiftPoint(userPositionId)
    } else {
      anim.progress.setValue(0.01)
    }

    if (time < DURATION) {
      requestAnimationFrame(() => {
        anim.ms.setValue(DURATION)
        if (time > 0) {
          anim.progress.setValue(time / DURATION)
        }
        Animated.timing(anim.progress, {
          toValue: 1,
          duration: DURATION - time,
          useNativeDriver: true,
          easing: Easing.linear
        }).start(({ finished }) => {
          onShowAnimationEnd && onShowAnimationEnd()
          finished && abort()
        })
      })
    }
  }

  useImperativeHandle(ref, () => ({
    abort, showTiming,
  }))

  const ten = (key) => Array(10).fill(0)
    .map((_, number) => (
      <View key={`${key}-${number}`} style={styles.TimerNumber}>
        <Text style={styles.TimerText} key={number} >{number}</Text>
      </View>
    ))

  return (
    <>
      <Animated.View style={[styles.SpinnerContainer, {
        opacity: anim.opacity,
        transform: [
          { translateX: position.x },
          { translateY: position.y },
          { scale: anim.scale },
        ]
      }]}>
        <View style={styles.AvatarFilter}/>
      </Animated.View>

      <Animated.View style={[
        styles.TimerContainer, {
          opacity: anim.opacity,
          transform: [
            { translateX: position.x },
            { translateY: position.y },
            { scale: anim.scale },
          ]
        }
      ]}>
        <Animated.View style={anim.s1}>
          { ten('s1') }
        </Animated.View>

        <Animated.View style={anim.s2} >
          { ten('s2') }
        </Animated.View>
      </Animated.View>

      <Animated.View style={[styles.Progress, {
        opacity: anim.opacity,
        transform: [
          { translateX: position.x },
          { translateY: position.y },
          { rotate: anim.rotate },
          { scale: anim.scale },
        ]
      }]}>
        <Image source={images.progress} style={styles.ProgressImage} resizeMode={'contain'}/>
        <Image source={images.progressGlow} style={styles.ProgressImage} resizeMode={'contain'}/>
      </Animated.View>
    </>
  )
}), (prevProps, nextProps) => true)
