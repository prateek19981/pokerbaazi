import React, { FunctionComponent, useCallback, useRef } from 'react'
import { Animated, Image, StatusBar } from 'react-native'
import * as SplashScreen from 'expo-splash-screen'
import { timing } from '../../theme'
import { isFunction } from 'lodash'
import styles from './intro-screen.styles'
import IntroScreenProps from './intro-screen.props'

// IMPORTANT: This screen is not a part of the navigation.
// See app.tsx to understand how it's utilized.

export const IntroScreen: FunctionComponent<IntroScreenProps> = (props) => {
  const fadeOutValue = useRef(new Animated.Value(1)).current

  const startFadeOut = useCallback(async () => {
    await SplashScreen.hideAsync()

    Animated.timing(fadeOutValue, {
      toValue: 0,
      duration: timing.quick,
      useNativeDriver: true,
    }).start(() => isFunction(props.onFinished) && props.onFinished())
  }, [])

  return (
    <Animated.View style={[styles.Container, { opacity: fadeOutValue }]}>
      <StatusBar hidden={true}/>
      <Image
        style={styles.Logo}
        source={require('./../../../assets/splash.png')}
        onLoad={startFadeOut}
      />
    </Animated.View>
  )
}
