import { Lotties } from '@assets'
import { CustomLottieView } from '@components'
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
}

const SplashWinnerBadge = forwardRef((_, ref: Ref<SplashWinnerBadgeRef>) => {
  const opacity = useSharedValue(0)
  const [visible, setVisible] = useState(false)

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value
  }))

  const show = useRef(() => {
    setVisible(true)
    opacity.value = withTiming(1, { duration: 300 })
  }).current

  const hide = useRef(() => {
    opacity.value = withTiming(0, { duration: 300 }, (finished) => {
      if (finished) {
        runOnJS(setVisible)(false)
      }
    })
  }).current

  const handleSplashAnimationFinish = useRef(() => {
    hide()
  }).current

  useImperativeHandle(ref, () => ({
    show
  }))

  if (!visible) return null

  return (
    <Animated.View
      style={[StyleSheet.absoluteFillObject, animatedStyle, styles.Container]}
      pointerEvents="none"
    >
      <CustomLottieView
        source={Lotties.SplashPotWinnerText}
        autoPlay
        loop={false}
        onAnimationFinish={handleSplashAnimationFinish}
        style={styles.SplashWinnerLottie}
      />
    </Animated.View>
  )
})

export { SplashWinnerBadge }
