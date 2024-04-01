import { View } from 'react-native'
import React, { useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

import { CustomImage, CustomLottieView, CustomText, SlideToUnlock, SlideToUnlockRef } from '@components'
import { animateTiming, Biometrics, BIOMETRICS_RESPONSE, BIOMETRICS_STATUS, images } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { ErrorHandler } from '@services'

import { makeStyles } from './authorization-biometrics.styles'
import { getAvatarImage } from '@assets'

export const AuthorizationBiometrics = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const slideToUnlockRef = useRef<SlideToUnlockRef>(null)

  const avatarImageSource = getAvatarImage(store.AuthStore.avatarImage)

  const [isVisible, setIsVisible] = useState(store.BiometricsStore.shouldCheckBiometrics)

  const isAuthenticated = useSharedValue(0, true)

  const screenContainerStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - isAuthenticated.value,
      transform: [
        { scale: 1 + isAuthenticated.value }
      ]
    }
  })

  const authenticateBiometrics = async () => {
    slideToUnlockRef.current?.reset()
    try {
      const biometricsResponse: BIOMETRICS_RESPONSE = await Biometrics.checkBiometrics()
      const isSuccess = biometricsResponse.status === BIOMETRICS_STATUS.SUCCESS

      if (isSuccess) {
        store.BiometricsStore.setUserBiometricAuthenticated(true)
        await animateTiming(isAuthenticated, 1, { duration: 500 })
        setIsVisible(false)
      }
    } catch (err) {
      ErrorHandler.log(`'[BIOMETRICS_ERROR authenticateBiometrics]': ${err}`)
    }
  }

  if (!isVisible) {
    return null
  }

  return (
    <Animated.View style={[styles.Container, screenContainerStyle]} onLayout={authenticateBiometrics}>
      <CustomImage source={images.image_biometrics_background} style={styles.BackgroundImage} />
      <View style={styles.UserContainer}>
        <CustomText style={styles.WelcomeBackText}>Welcome Back</CustomText>
        <CustomText style={styles.UsernameText}>{store.AuthStore.userNickname}</CustomText>
        <View style={styles.UserAvatarContainer}>
          <CustomLottieView style={styles.UserAvatarLottie} source={require('./assets/avatar-background-lottie.json')} autoPlay loop speed={2} />
          <CustomImage source={avatarImageSource} style={styles.UserAvatar} />
        </View>
      </View>
      <SlideToUnlock ref={slideToUnlockRef} onComplete={authenticateBiometrics} sliderText={'Slide To Unlock'} />
    </Animated.View>
  )

})
