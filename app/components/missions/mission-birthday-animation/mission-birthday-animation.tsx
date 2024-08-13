import { getImage, Lotties } from '@assets'
import { Device } from '@baazi-games/rn-utils-device'
import { CustomImage, CustomLottieView, CustomLottieViewRef, CustomView } from '@components'
import React, { useEffect, useRef } from 'react'
import Reanimated, { Easing, useAnimatedStyle, useSharedValue, withDelay, withSequence, withTiming } from 'react-native-reanimated'
import { styles } from './mission-birthday-animation.styles'
import { Image } from 'react-native'

export const MissionBirthdayAnimation = () => {

  const CustomReAnimatedView = Reanimated.createAnimatedComponent(CustomView)
  const CustomReAnimatedImage = Device.isAndroid ? Reanimated.createAnimatedComponent(Image) : Reanimated.createAnimatedComponent(CustomImage)

  const FIRST_ANIMATION_DURATION = 1000
  const SECOND_ANIMATION_DURATION = 1500
  const FIXED_VALUE_WIDTH = 35
  const CONTAINER_HEIGHT = 295 / 2 - (Device.isAndroid ? 10 : 0)

  // New code
  const lottieRef = useRef<CustomLottieViewRef>(null)
  const cakeScale = useSharedValue(1)
  const textOpacity = useSharedValue(0)
  const cakeTranslate = useSharedValue(0)

  const balloonsTranslate = useSharedValue(0)
  const balloonsOpacity = useSharedValue(0)

  useEffect(() => {

    cakeScale.value = withSequence(
      withTiming(5, {
        duration: FIRST_ANIMATION_DURATION,
        easing: Easing.inOut(Easing.quad)
      }),
      withTiming(3, {
        duration: SECOND_ANIMATION_DURATION,
        easing: Easing.inOut(Easing.quad)
      })
    )

    textOpacity.value = withTiming(1, {
      duration: FIRST_ANIMATION_DURATION
    })

    const timeOutID = setTimeout(() => {
      lottieRef?.current?.play()
    }, FIRST_ANIMATION_DURATION * 0.5)

    cakeTranslate.value = withDelay(FIRST_ANIMATION_DURATION, withTiming(1, {
      duration: SECOND_ANIMATION_DURATION,
      easing: Easing.inOut(Easing.quad)
    }))

    balloonsOpacity.value = withDelay(FIRST_ANIMATION_DURATION, withTiming(1, {
      duration: SECOND_ANIMATION_DURATION
    }))

    balloonsTranslate.value = withDelay(FIRST_ANIMATION_DURATION, withTiming(135, {
      duration: SECOND_ANIMATION_DURATION
    }))

    return () => {
      clearTimeout(timeOutID)
    }
  }, [])

  const animatedStylesCake = useAnimatedStyle(() => ({
    transform: [
      { scale: cakeScale.value },
      { translateX: cakeTranslate.value * (Device.screenWidth / 5 - FIXED_VALUE_WIDTH) },
      { translateY: -cakeTranslate.value * (CONTAINER_HEIGHT / 5)}
    ],
    opacity: textOpacity.value
  }))

  const animateStylesBalloons = useAnimatedStyle(() => ({
    opacity: balloonsOpacity.value
  }))

  const animatedStylesTranslateBalloons = useAnimatedStyle(() => ({
    transform: [{ translateY: -balloonsTranslate.value }]
  }))

  return (
    <CustomView style={styles.BirthdayOverlay}>
      <CustomView style={styles.LottieViewContainer}>
        <CustomLottieView
          ref={lottieRef}
          style={styles.BirthdayLottie}
          source={Lotties.BirthdayConfetti}
          resizeMode={'contain'}
          loop={false}
        />
      </CustomView>
      <CustomReAnimatedView style={styles.BirthdayCakeContainer}>
        <CustomReAnimatedImage
          style={[styles.BirthdayCake, animatedStylesCake]}
          source={getImage('image_birthday_cake')}
          resizeMode={'contain'}
        />
        <CustomReAnimatedImage
          style={[styles.BirthdayBalloons, animatedStylesTranslateBalloons, animateStylesBalloons]}
          source={getImage('image_balloons')}
          resizeMode={'contain'}
        />
      </CustomReAnimatedView>
    </CustomView>
  )
}
