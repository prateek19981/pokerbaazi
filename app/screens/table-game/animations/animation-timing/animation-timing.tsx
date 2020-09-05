import React, { forwardRef, memo, Ref, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { Animated, Easing, Image, Text, View } from 'react-native'
import images from './animation-timing.images'
import { styles } from './animation-timing.styles'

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
  const [spinnerOptions, setSpinnerOptions] = useState({
    time: 0,
    startAnimationFrom: 0,
    seconds: 0,
    userPositionId: 0,
    maxValue: 0
  })
  const fadeIn = 50
  const fadeOut = 500
  const { current: spinner } = useRef<Animated.Value>(new Animated.Value(spinnerOptions.startAnimationFrom))
  const timerID = useRef<number>(null)
  let timer
  const loaded = useRef(false)
  const inputArray = []
  const outputArray = []
  const [timerValue, setTimerValue] = useState({ count: 0 })

  const progressInner = images.progressInnerGlow
  const progressOuter = images.progressOuterGlow
  const progress = images.progress

  const abort = (callback) => {
    spinner.setValue(spinnerOptions.maxValue - fadeOut)
    Animated.timing(spinner, {
      toValue: spinnerOptions.maxValue,
      duration: 200,
      useNativeDriver: true,
      easing: Easing.quad,
    }).start(() => {
      clearInterval(timer)
      spinner.setValue(0)
      callback && callback()
    })
  }

  const spin = useCallback((toValue, duration) => {
    Animated.timing(spinner, {
      toValue: toValue,
      duration: duration,
      useNativeDriver: true,
      easing: Easing.quad,
    }).start(() => {
      clearInterval(timer)
      spinner.setValue(0)
    })
  }, [spinner, timer])

  const fadeAnimation = () => {
    if (loaded.current) {
      return spinner.interpolate({
        inputRange: [0, fadeIn, spinnerOptions.maxValue - fadeOut, spinnerOptions.maxValue],
        outputRange: [0, 1, 1, 0]
      })
    }
    return 0
  }

  const scale = spinner.interpolate({
    inputRange: [spinnerOptions.maxValue - fadeOut, spinnerOptions.maxValue - 1, spinnerOptions.maxValue],
    outputRange: [1, 3, 1],
    extrapolate: 'clamp'
  })

  const rotate = () => {
    const toValue = spinnerOptions.maxValue / 1000
    for (let i = 0; i < toValue; i++) {
      inputArray.push(i * 1000)
      if (toValue - i < 8) {
        outputArray.push(`${360 * i + (10 * Math.pow(i - toValue + 8, 2)) / 2}deg`)
      } else {
        outputArray.push(`${360 * i}deg`)
      }
    }
    return spinner.interpolate({
      inputRange: inputArray,
      outputRange: outputArray,
    })
  }

  const startAnimation = useCallback(() => {
    const duration = Math.max((spinnerOptions.seconds * 1000 + fadeIn + fadeOut) - spinnerOptions.time, 0)
    const toValue = spinnerOptions.maxValue
    const timeLeft = spinnerOptions.seconds - (spinnerOptions.startAnimationFrom / 1000)
    spin(toValue, duration)
    setTimerValue({ count: timeLeft })
  }, [spin, spinnerOptions.maxValue, spinnerOptions.seconds, spinnerOptions.startAnimationFrom, spinnerOptions.time])

  useImperativeHandle(ref, () => ({
    abort,
    showTiming(time, userPositionId, seconds) {
      setSpinnerOptions({
        time,
        startAnimationFrom: time,
        userPositionId,
        seconds,
        maxValue: seconds * 1000
      })
    },
  }))

  useEffect(() => {
    if (loaded.current) {
      startAnimation()
    } else {
      loaded.current = true
    }
  }, [spinnerOptions, startAnimation])

  useEffect(() => {
    if (timerValue.count > 0) {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      timer = setInterval(() => {
        setTimerValue({ count: timerValue.count - 1 })
      }, 1000)
      return () => clearInterval(timer)
    }
    return undefined
  }, [timerValue])

  return (
    <>
      <Animated.View style={[styles.SpinnerContainer, {
        opacity: fadeAnimation(),
        transform: [
          // { scale },
          { translateX: userPositions[spinnerOptions.userPositionId].x },
          { translateY: userPositions[spinnerOptions.userPositionId].y }
        ]
      }]}>
        <View style={styles.AvatarFilter}/>
        <Text style={styles.ProgressNumber}>{timerValue.count}</Text>
        <Animated.View style={[styles.Progress, {
          opacity: fadeAnimation(),
        }, loaded.current && {
          transform: [{ rotate: rotate() }]
        }]}>
          <Image source={progress} style={styles.ProgressImage} resizeMode={'contain'}/>
          <Image source={progressOuter} style={styles.ProgressImage} resizeMode={'contain'}/>
        </Animated.View>
      </Animated.View>
    </>
  )
}), (prevProps, nextProps) => true)
