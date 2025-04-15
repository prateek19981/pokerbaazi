import React, { useEffect, useRef } from 'react'

import { CustomLinearGradient, CustomLottieView, CustomLottieViewRef, CustomText, CustomView } from '@components'
import { useTheme } from '@theme'
import { makeStyles } from './tds-bonus-animation.style'

import Reanimated, {
  Easing,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming
} from 'react-native-reanimated'
import { Lotties } from '@assets'

interface TdsBonusAnimationProps {
  bonusAmount: number
}
const CustomReAnimatedLinerGradient = Reanimated.createAnimatedComponent(CustomLinearGradient)
export const TdsBonusAnimation: React.FC<TdsBonusAnimationProps> = (props: TdsBonusAnimationProps) => {
  const { bonusAmount = 0 } = props
  const containerOpacity = useSharedValue(0)
  const containerScale = useSharedValue(0.8)
  const lottieRef1 = useRef<CustomLottieViewRef>(null)
  const lottieRef2 = useRef<CustomLottieViewRef>(null)
  const animatedStyleHeader = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
    transform: [{ scale: containerScale.value }]
  }))

  const playLottie = (): void => {
    lottieRef1.current?.play()
    lottieRef2.current?.play()
  }
  const startAnimation = (): void => {
    'worklet'
    containerOpacity.value = withRepeat(
      withSequence(
        withDelay(
          300,
          withTiming(1, { duration: 100 }, () => {
            containerScale.value = withSequence(
              withTiming(0.9, { duration: 500, easing: Easing.inOut(Easing.cubic) }),
              withTiming(0.8, { duration: 500, easing: Easing.inOut(Easing.cubic) }),
              withTiming(1, { duration: 500, easing: Easing.inOut(Easing.cubic) }, () => {
                runOnJS(playLottie)()
              })
            )
          })
        ),
        withDelay(
          3000,
          withTiming(0, { duration: 100, easing: Easing.inOut(Easing.cubic) }, () => {
            containerScale.value = 0.8
          })
        )
      ),
      -1,
      true
    )
  }
  useEffect(() => startAnimation(), [])
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <CustomView style={styles.JustifyCenter}>
      <CustomView style={styles.TdsBonusWrapper}>
        <CustomReAnimatedLinerGradient
          colors={[colors.palette.yellow6D6, colors.palette.yellowFFFC, colors.palette.yellow6D6]}
          useAngle={true}
          angle={90}
          style={[styles.TdsBonusContainer, animatedStyleHeader]}
        >
          <CustomText style={styles.TdsBonusText}>{`+₹${bonusAmount} TDS Refund`}</CustomText>
        </CustomReAnimatedLinerGradient>
        <CustomLottieView source={Lotties.GoldenConfetti} autoPlay={false} loop={false} style={styles.Lottie1} ref={lottieRef1} />
        <CustomLottieView source={Lotties.GoldenConfetti} autoPlay={false} loop={false} style={styles.Lottie2} ref={lottieRef2} />
      </CustomView>
    </CustomView>
  )
}
