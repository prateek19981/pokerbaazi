import React, { FunctionComponent, useCallback, useRef, useState, useEffect } from 'react'
import { Animated, Image, StatusBar, Easing, Text, InteractionManager } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import { timing } from '../../theme'
import { isFunction } from 'lodash'
import styles, { LOGO_TRANSLATE_Y } from './intro-screen.styles'
import IntroScreenProps from './intro-screen.props'
import { ProgressBar } from '../../components'
import device from '../../utils/device'

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's utilized.

const images = {
  logo: require('./../../../assets/splash.png'),
  tourneyDetails: require('./assets/tourneyDetails.png'),
}

export const IntroScreen: FunctionComponent<IntroScreenProps> = (props) => {
  const fadeOutValue = useRef(new Animated.Value(1)).current

  const firstStep = useRef(new Animated.Value(0)).current
  const secondStep = useRef(new Animated.Value(0)).current
  const thirdStep = useRef(new Animated.Value(0)).current

  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (progress >= 100) {
      const task = InteractionManager.runAfterInteractions(() => {
        isFunction(props.onFinished) && props.onFinished()
      })

      return task.cancel()
    }
  }, [progress])

  const startFadeOut = useCallback(async () => {
    await SplashScreen.hideAsync()

    Animated.sequence([
      Animated.timing(firstStep, {
        toValue: 1,
        duration: 750,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(secondStep, {
        toValue: 1,
        duration: 300,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
      Animated.timing(thirdStep, {
        toValue: 1,
        duration: 300,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => {
        setProgress(progress + 100)
      })
    })

    // Animated.timing(fadeOutValue, {
    //   toValue: 0,
    //   duration: timing.quick,
    //   useNativeDriver: true,
    // }).start(finish)
  }, [])

  const logoTranslateY = firstStep.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -LOGO_TRANSLATE_Y],
    extrapolate: 'clamp'
  })

  return (
    <Animated.View style={[styles.Container, { opacity: fadeOutValue }]}>
      <StatusBar hidden={true}/>

      <Animated.Image
        style={[styles.Logo, { transform: [{ translateY: logoTranslateY }] }]}
        source={images.logo}
        onLoad={startFadeOut}
      />
      <Animated.View style={[styles.LogoTextContainer, { opacity: secondStep }]}>
        <Text style={styles.LogoText}>PokerBaazi.com</Text>
        <Text style={styles.LogoTextSuper}>TM</Text>
      </Animated.View>
      <Animated.Text style={[styles.FooterText, { opacity: secondStep }]}>
        "Ab India Khelega Poker"
      </Animated.Text>

      <Animated.View style={[styles.FooterContainer, { opacity: firstStep }]}>
        <Image
          style={styles.FooterImage}
          source={images.tourneyDetails}
        />
        <Animated.View style={[styles.ProgressBarContainer, { opacity: thirdStep }]}>
          <ProgressBar
            progress={progress}
            width={device.windowWidth * 0.6}
          />
        </Animated.View>
      </Animated.View>
    </Animated.View>
  )
}
