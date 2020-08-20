import React, { useRef, memo, forwardRef, useImperativeHandle, useState, Ref, useEffect, useMemo } from 'react'
import { Animated, Image, Text, Easing, View } from 'react-native'
import images from '../../assets'
import { styles } from './spinner-animation.styles'

interface Props {
  ref?: Ref<{ startAnimation: any }>
  onAnimationEnd?: () => void
}

export const Spinner: React.FunctionComponent<Props> = memo(forwardRef((props: Props, ref) => {
  const { onAnimationEnd } = props
  const fadeOutDuration = 250

  const { current: spinner } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: spinnerAcc } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: fadeAnim } = useRef<Animated.Value>(new Animated.Value(0))
  const { current: opacity } = useRef<Animated.Value>(new Animated.Value(1))
  const timerID = useRef<number>(null)

  const rotate = Animated.add(spinner, spinnerAcc).interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  })

  const [timerValue, setTimerValue] = useState(0)
  const [isSpinnerShown, setSpinner] = useState(false)

  const progressInner = images.progress_inner_glow
  const progressOuter = images.progress_outer_glow
  const progress = images.progress

  const spin = (duration, toValue) => {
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
        setSpinner(false)
      }
    })
  }

  useEffect(() => {
    if (timerValue > 0) {
      const timer = setInterval(() => setTimerValue(timerValue - 1), 1000)
      return () => clearInterval(timer)
    }
  }, [timerValue])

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

  const startAnimation = (time) => {
    setSpinner(true)
    const duration = time * 1000
    const toValue = time
    setTimerValue(toValue)
    spin(duration, toValue)
  }

  useImperativeHandle(ref, () => ({
    abort,
    startAnimation(time) {
      startAnimation(time)
    },
  }))

  const spinnerComponent = useMemo(() => (
    <Animated.View style={[styles.progress, { opacity: fadeAnim, transform: [{ rotate: rotate }] }]}>
      <Image source={progress} style={styles.progressImage} resizeMode={'contain'}/>
      <Image source={progressOuter} style={styles.progressImage} resizeMode={'contain'}/>
    </Animated.View>
  ), [])

  return (
    <>
      <Animated.View style={[styles.spinnerContainer, { opacity: fadeAnim }]}>
        {console.log('render')}
        <View style={styles.avatarFilter}/>
        <Text style={styles.progressNumber}>{timerValue}</Text>
        {spinnerComponent}
      </Animated.View >
    </>
  )
}))
