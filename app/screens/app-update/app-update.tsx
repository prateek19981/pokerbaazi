import React, { FunctionComponent, useCallback, useEffect, useRef, useState } from 'react'
import { Animated, Image, Text } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import { timing } from '@theme'
import { isFunction } from 'lodash'
import { LOGO_TRANSLATE_Y, styles } from './app-update.styles'
import IntroScreenProps from './app-update.props'
import { ProgressBar } from '../../components'
import { Device } from '@utils'

import { Carousel } from './components/carousel/carousel'

const splash = require('./../../../assets/splash.png')
const tourneyDetails = require('./assets/tourney-details.png')

const data = [
  'Ab India Khelega Poker 1',
  'Ab India Khelega Poker 2',
  'Ab India Khelega Poker 3',
  'Ab India Khelega Poker 4',
  'Ab India Khelega Poker 5',
]

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's utilized.

export const AppUpdate: FunctionComponent<IntroScreenProps> = props => {
  const fadeOutValue = useRef(new Animated.Value(1)).current
  const animatedValue = useRef(new Animated.Value(0)).current

  const [loaded, setLoaded] = useState(false)
  const [fading, setFading] = useState(false)
  const [remove, setRemove] = useState(false)

  const [progress, setProgress] = useState(0)

  const startFadeOut = useCallback(async () => {
    await SplashScreen.hideAsync()

    Animated.timing(fadeOutValue, {
      toValue: 0,
      duration: timing.quick,
      useNativeDriver: true,
    }).start(() => {
      isFunction(props.onFinished) && props.onFinished()
      setRemove(true)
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

  // Once logo image has loaded:
  // 1. Hide native splash scren
  // 2. Start fade-out animation
  //
  useEffect(() => {
    loaded && startFadeOut()
  }, [loaded])

  return remove ? null : (
    <Animated.View style={[styles.Container, { opacity: fadeOutValue }]}>
      <Animated.View style={[styles.LogoTextContainer, { opacity: logoTextOpacity }]}>
        <Text style={styles.LogoText}>PokerBaazi.com</Text>
        <Text style={styles.LogoTextSuper}>TM</Text>
      </Animated.View>
      <Carousel style={{ opacity: textOpacity }} data={data}/>
      <Animated.View style={[styles.FooterContainer, { opacity: footerOpacity }]}>
        <Image style={styles.FooterImage} source={tourneyDetails}/>
        <Animated.View style={[styles.ProgressBarContainer, { opacity: progressOpacity }]}>
          <ProgressBar progress={progress} width={Device.windowWidth * 0.6}/>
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
