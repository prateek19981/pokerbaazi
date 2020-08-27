import React, { forwardRef, memo, Ref, useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react'
import { Animated, Easing, Image, Text, View } from 'react-native'
import images from './animation-timing.images'
import { styles } from './animation-timing.styles'
import { TimerText } from './component/timer-text'

interface Props {
  ref?: Ref<{ startTimerAnimation: any }>
  onAnimationEnd?: () => void
}

export const AnimationTiming: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const { onAnimationEnd } = props
  const fadeOutDuration = 250
  const position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const { current: spinner } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: spinnerAcc } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: fadeAnim } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: opacity } = useRef<Animated.Value>(new Animated.Value(1))
  const timerID = useRef<number>(null)
  const [spinnerOptions, setSpinnerOptions] = useState({
    time: 0,
    onAnimationEnd: null,
    onAnimationStart: null,
    spinnerPosition: null
  })

  const loaded = useRef(false)

  const rotate = Animated.add(spinner, spinnerAcc).interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  })

  const [timerValue, setTimerValue] = useState(0)
  const [isSpinnerShown, setSpinner] = useState(false)

  const progressInner = images.progressInnerGlow
  const progressOuter = images.progressOuterGlow
  const progress = images.progress

  const spin = (duration, toValue) => {
    spinnerOptions.onAnimationStart && spinnerOptions.onAnimationStart()
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.timing(spinner, {
          easing: Easing.linear,
          toValue: toValue - 8,
          duration: duration - 8000 + fadeOutDuration,
          useNativeDriver: true,
        }),
        Animated.parallel([
          Animated.timing(spinnerAcc, {
            easing: Easing.linear,
            toValue: 8,
            duration: 8000 + fadeOutDuration,
            useNativeDriver: true,
          }),
          Animated.timing(spinner, {
            easing: Easing.quad,
            toValue: toValue,
            duration: 8000 + fadeOutDuration,
            useNativeDriver: true,
          }),
          Animated.timing(fadeAnim, {
            toValue: 0,
            delay: 7750,
            duration: fadeOutDuration,
            useNativeDriver: true,
          }),
        ]),
      ]),
    ]).start((state) => {
      if (state.finished) {
        spinnerOptions.onAnimationEnd && spinnerOptions.onAnimationEnd()
        setSpinner(false)
      }
    })
  }

  // useEffect(() => {
  //   if (timerValue > 0) {
  //     const timer = setInterval(() => setTimerValue(timerValue - 1), 1000)
  //     return () => clearInterval(timer)
  //   }
  //   return undefined
  // }, [timerValue])

  const abort = useMemo(() => (callback) => {
    Animated.timing(opacity, {
      toValue: 0,
      duration: 500,
      useNativeDriver: true,
    }).start((state) => {
      if (state.finished) {
        setSpinner(false)
        clearInterval(timerID.current)
        spinner.setValue(0)
        spinnerAcc.setValue(0)
        fadeAnim.setValue(0)
        setTimerValue(0)
        opacity.setValue(1)
        callback && callback()
      }
    })
  }, [])

  const startAnimation = () => {
    setSpinner(true)
    const duration = spinnerOptions.time * 1000
    const toValue = spinnerOptions.time
    setTimerValue(toValue)
    spin(duration, toValue)
  }

  useImperativeHandle(ref, () => ({
    abort,
    startTimerAnimation(time, spinnerPosition, onAnimationStart, onAnimationEnd) {
      position.setValue(spinnerPosition)
      setSpinnerOptions({
        time,
        spinnerPosition,
        onAnimationStart,
        onAnimationEnd
      })
    },
  }))

  useEffect(() => {
    if (loaded.current) {
      startAnimation()
    } else {
      loaded.current = true
    }
  }, [spinnerOptions])

  const spinnerComponent = useMemo(() => (
    <Animated.View style={[styles.progress, { opacity: fadeAnim, transform: [{ rotate: rotate }] }]}>
      {console.warn('spinner re-render')}
      <Image source={progress} style={styles.progressImage} resizeMode={'contain'}/>
      <Image source={progressOuter} style={styles.progressImage} resizeMode={'contain'}/>
    </Animated.View>
  ), [])

  return (
    <>
      <Animated.View style={[styles.spinnerContainer, {
        opacity: fadeAnim,
        transform: [
          { translateX: position.x },
          { translateY: position.y }
        ],
      }]}>
        {console.warn('timer re-render')}
        <View style={styles.avatarFilter}/>
        <TimerText timer={spinnerOptions.time} />
        {spinnerComponent}
      </Animated.View>
    </>
  )
}), (prevProps, nextProps) => true)
