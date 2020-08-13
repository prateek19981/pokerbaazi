import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Image, Easing, Text } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import { timing } from '../../theme'
import { isFunction } from 'lodash'
import { styles, LOGO_TRANSLATE_Y } from './app-update.styles'
import IntroScreenProps from './app-update.props'
import { ProgressBar } from '../../components'
import { Device } from '../../utils'

import { Carousel } from './components/carousel/carousel'

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's utilized.

const splash = require('./../../../assets/splash.png')
const tourneyDetails = require('./assets/tourney-details.png')

const data = [
  'Ab India Khelega Poker 1',
  'Ab India Khelega Poker 2',
  'Ab India Khelega Poker 3',
  'Ab India Khelega Poker 4',
  'Ab India Khelega Poker 5',
]

export const AppUpdate: FunctionComponent<IntroScreenProps> = props => {
  const { canBeHidden } = props
  const fadeOutValue = useRef(new Animated.Value(1)).current
  const animatedValue = useRef(new Animated.Value(0)).current

  const [progress, setProgress] = useState(0)
  const [isLoaded, setLoaded] = useState(false)

  // useEffect(() => {
  //   if (progress >= 100) {
  //     const task = InteractionManager.runAfterInteractions(() => {
  //       isFunction(props.onFinished) && props.onFinished()
  //     })

  //     return task.cancel()
  //   }
  const startFadeOut = useCallback(async () => {
    await SplashScreen.hideAsync()

    // Animated.sequence([
    //   Animated.timing(animatedValue, {
    //     toValue: 1,
    //     duration: 750,
    //     easing: Easing.inOut(Easing.ease),
    //     useNativeDriver: true,
    //   }),
    //   Animated.timing(animatedValue, {
    //     toValue: 2,
    //     duration: 1750,
    //     easing: Easing.inOut(Easing.ease),
    //     useNativeDriver: true,
    //   })
    // ]).start(() => {
    //   Animated.timing(animatedValue, {
    //     toValue: 3,
    //     duration: 1000,
    //     easing: Easing.inOut(Easing.ease),
    //     useNativeDriver: true,
    //   }).start(() => {
    //     setProgress(progress + 50)
    //   })
    // })

    Animated.timing(fadeOutValue, {
      toValue: 0,
      duration: timing.quick,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
    })
  }, [])

  const logoTranslateY = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -LOGO_TRANSLATE_Y],
    extrapolate: 'clamp',
  })

  const logoTextOpacity = animatedValue.interpolate({
    inputRange: [1, 1.5],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const textOpacity = animatedValue.interpolate({
    inputRange: [1.5, 2],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const footerOpacity = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  const progressOpacity = animatedValue.interpolate({
    inputRange: [2, 3],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  // }, [progress])
  useEffect(() => {
    canBeHidden && isLoaded && startFadeOut()
  }, [canBeHidden, isLoaded])

  return (
    <Animated.View style={[styles.Container, { opacity: fadeOutValue }]}>
      <Animated.View style={[styles.LogoTextContainer, { opacity: logoTextOpacity }]}>
        <Text style={styles.LogoText}>PokerBaazi.com</Text>
        <Text style={styles.LogoTextSuper}>TM</Text>
      </Animated.View>
      <Carousel style={{ opacity: textOpacity }} data={data}/>
      <Animated.View style={[styles.FooterContainer, { opacity: footerOpacity }]}>
        <Image style={styles.FooterImage} source={tourneyDetails} />
        <Animated.View style={[styles.ProgressBarContainer, { opacity: progressOpacity }]}>
          <ProgressBar progress={progress} width={Device.windowWidth * 0.6} />
        </Animated.View>
      </Animated.View>
      <Animated.Image
        style={[styles.Logo, { transform: [{ translateY: logoTranslateY }] }]}
        source={splash}
        onLoad={() => setLoaded(true)}
      />
    </Animated.View>
  )
}
