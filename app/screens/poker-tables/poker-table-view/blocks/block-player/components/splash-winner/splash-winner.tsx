import { Lotties } from '@assets'
import { CustomLottieView, CustomLottieViewRef } from '@components'
import React, {
  forwardRef,
  Ref,
  useImperativeHandle,
  useState,
  useRef
} from 'react'
import { StyleSheet } from 'react-native'
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS
} from 'react-native-reanimated'
import { styles } from './splash-winner.styles'

export interface SplashWinnerBadgeRef {
  show: () => void
  reset: () => void
}

const SplashWinnerBadge = forwardRef((_, ref: Ref<SplashWinnerBadgeRef>) => {
  const opacity = useSharedValue(0)
  const [visible, setVisible] = useState(false)
  const splashWinnerRef = useRef<CustomLottieViewRef>(null)

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value
  }))

  const show = useRef(() => {
    setVisible(true)
    opacity.value = withTiming(1, { duration: 300 })
    splashWinnerRef.current?.play()
  }).current

  const hide = useRef(() => {
    opacity.value = withTiming(0, { duration: 300 }, (finished) => {
      if (finished) {
        runOnJS(setVisible)(false)
      }
    })
  }).current

  const reset = useRef(() => {
    splashWinnerRef.current?.pause()
    splashWinnerRef.current?.reset()
    setVisible(false)
  }).current

  useImperativeHandle(ref, () => ({ show, reset }))

  if (!visible) {
    return null
  }

  return (
    <Animated.View pointerEvents={'none'} style={[StyleSheet.absoluteFillObject, animatedStyle, styles.Container]}>
      <CustomLottieView
        source={Lotties.SplashPotWinnerText}
        ref={splashWinnerRef}
        loop={false}
        onAnimationFinish={hide}
        style={styles.SplashWinnerLottie}
      />
    </Animated.View>
  )
})

export { SplashWinnerBadge }
