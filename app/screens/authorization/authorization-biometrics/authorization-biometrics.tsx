import { View } from 'react-native'
import React, { useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomLottieView, CustomText, icons, SlideToUnlock, SlideToUnlockRef } from '@components'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { makeStyles } from './authorization-biometrics.styles'
import { animateTiming, Biometrics, BIOMETRICS_RESPONSE, BIOMETRICS_STATUS, images } from '@utils'
import { Sentry } from '@services'
import Animated, { useAnimatedStyle, useSharedValue } from 'react-native-reanimated'

export const AuthorizationBiometrics = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()
  const { shouldCheckBiometrics } = store.BiometricsStore
  const { avatarImage, userNickname } = store.AuthStore

  const slideToUnlockRef = useRef<SlideToUnlockRef>(null)

  const avatarImageSource = icons[avatarImage.toLowerCase()]

  const [isVisible, setIsVisible] = useState(shouldCheckBiometrics)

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
        store.BiometricsStore.toggleAuthentication(true)
        await animateTiming(isAuthenticated, 1, { duration: 500 })
        setIsVisible(false)
      }
    } catch (err) {
      Sentry.log(`'[BIOMETRICS_ERROR authenticateBiometrics]': ${err}`)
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
        <CustomText style={styles.UsernameText}>{userNickname}</CustomText>
        <View style={styles.UserAvatarContainer}>
          <CustomLottieView containerStyle={styles.UserAvatarLottieContainer} style={styles.UserAvatarLottie} source={require('./assets/avatar-background-lottie.json')} autoPlay loop speed={2} />
          <CustomImage source={avatarImageSource} style={styles.UserAvatar} />
        </View>
      </View>
      <SlideToUnlock ref={slideToUnlockRef} onComplete={authenticateBiometrics} sliderText={'Slide To Unlock'} />
    </Animated.View>
  )

})
