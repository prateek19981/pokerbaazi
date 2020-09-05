import React, { forwardRef, memo, Ref, useEffect, useCallback, useImperativeHandle, useRef, useState, useMemo } from 'react'
import { Animated, Easing, Image, TextInput, Text, View } from 'react-native'
import images from './animation-timing.images'
import { styles } from './animation-timing.styles'
import isNumber from 'lodash/isNumber'
import { PlayerPoints } from '../../import/get-player-points'

interface Props {
  ref?: Ref<{ showTiming: any }>,
  points: PlayerPoints
}

export const AnimationTiming: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const { points } = props
  const position = points.timing[0]

  const textRef = useRef(null)
  const intervalRef = useRef<NodeJS.Timeout>(null)
  const secondsRef = useRef<number>(null)
  const psitionId = useRef<number>(0)

  const anim = useMemo(() => {
    const ms = new Animated.Value(0)
    const timing = new Animated.Value(0)

    const rotate = Animated.modulo(timing, 1000).interpolate({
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
      rotate, start, end, opacity, ms, timing, scale,
    }
  }, [])

  const setNativeText = text => {
    textRef.current &&
    textRef.current.setNativeProps({ text: `${text}` })
  }

  const cleanInterval = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = undefined
      secondsRef.current = 0
      setNativeText(0)
    }
  }, [])

  const runInterval = (seconds) => {
    if (!intervalRef.current) {
      secondsRef.current = seconds
      setNativeText(secondsRef.current)
      intervalRef.current = setInterval(() => {
        secondsRef.current -= 1
        if (secondsRef.current <= 0) {
          cleanInterval()
        }
        setNativeText(secondsRef.current)
      }, 1000)
    }
  }

  useEffect(() => {
    return () => {
      cleanInterval()
    }
  }, [cleanInterval])

  const abort = () => {
    anim.timing.setValue(0)
    anim.ms.setValue(0)
    cleanInterval()
  }

  const shiftPoint = (userPositionId) => {
    psitionId.current = userPositionId
    points.shiftPoint(userPositionId, position)
  }

  const showTiming = (time, userPositionId, seconds) => {
    const DURATION = seconds * 1000

    if (userPositionId !== psitionId.current) {
      abort()
      shiftPoint(userPositionId)
    } else {
      cleanInterval()
    }

    if (isNumber(time) && time < DURATION) {
      const timing = DURATION - time
      requestAnimationFrame(() => {
        runInterval(Math.floor(timing / 1000))
        anim.ms.setValue(timing)
        Animated.timing(anim.timing, {
          toValue: timing,
          duration: timing,
          useNativeDriver: true,
          easing: Easing.quad,
        }).start()
      })
    }
  }

  useImperativeHandle(ref, () => ({
    abort, showTiming,
  }))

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
        <TextInput editable={false} ref={textRef} style={styles.ProgressNumber}/>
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
