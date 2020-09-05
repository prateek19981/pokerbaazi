import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, Image, TextInput, Text, View } from 'react-native'
import images from './animation-timing.images'
import { styles } from './animation-timing.styles'
import range from 'lodash/range'

interface UserPosition {
  x: Animated.Value
  y: Animated.Value
}

interface Props {
  ref?: Ref<{ showTiming: any }>,
  onAnimationStart?: () => void
  onAnimationEnd?: () => void,
  userPositions: UserPosition[]
}

export const AnimationTiming: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const { onAnimationStart, onAnimationEnd, userPositions } = props
  const { current: seconds } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: timing } = useRef<Animated.Value>(new Animated.Value(0))
  const textRef = useRef(null)
  const intervalRef = useRef<NodeJS.Timeout>(null)
  const secondsRef = useRef<number>(null)

  // const timing = Animated.multiply(seconds, scale)
  const rotate = Animated.modulo(timing, 1000).interpolate({
    inputRange: [0, 1000],
    outputRange: ["0deg", "360deg"]
  })
  const scaleStart = timing.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
  })

  const scaleEnd = Animated.subtract(timing, seconds).interpolate({
    inputRange: [-1000, 0, 1],
    outputRange: [0, 1, 1],
  })
  console.log(scaleEnd, scaleStart)

  const opacity = Animated.multiply(scaleStart, 1).interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  })

  const abort = (callback) => {
  }

  const clearIntervalRef = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = undefined
      secondsRef.current = 0
    }
  }

  const runInterval = (seconds) => {
    if (!intervalRef.current) {
      secondsRef.current = seconds
      intervalRef.current = setInterval(() => {
        secondsRef.current -= 1
        if (secondsRef.current <= 0) {
          clearIntervalRef()
        }
        textRef.current &&
        textRef.current.setNativeProps({ text: `${secondsRef.current}` })
      }, 1000)
    }
  }

  useEffect(() => {
    return () => {
      clearIntervalRef()
    }
  }, [])

  const showTiming = (time, userPositionId, minute) => {
    clearIntervalRef()
    runInterval(minute)
    const duration = minute * 1000
    seconds.setValue(duration)
    Animated.timing(timing, {
      toValue: duration,
      duration,
      useNativeDriver: true,
      easing: Easing.quad,
    }).start(() => {
      // timing.setValue(0)
    })
  }

  useImperativeHandle(ref, () => ({
    abort, showTiming,
  }))

  return (
    <Animated.View style={[styles.SpinnerContainer, {
      opacity: opacity,
      transform: [
        { translateX: userPositions[2].x },
        { translateY: userPositions[2].y }
      ]
    }]}>
      <View style={styles.AvatarFilter}/>
      <TextInput editable={false} ref={textRef} style={styles.ProgressNumber}/>
      <Animated.View style={[styles.Progress, {
        transform: [{ rotate }]
      }]}>
        <Image source={images.progress} style={styles.ProgressImage} resizeMode={'contain'}/>
        <Image source={images.progressOuterGlow} style={styles.ProgressImage} resizeMode={'contain'}/>
      </Animated.View>

    </Animated.View>
  )
}), (prevProps, nextProps) => true)
