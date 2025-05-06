import React, { FunctionComponent, useEffect } from 'react'

import { CustomFastText, CustomLottieView, CustomTouchableOpacity } from '@components'
import { darkColors } from '@theme'

import { makeStyles } from './app-launch-network-error.styles'
import { restartApp } from '@services'
import { Lotties } from '@assets'
import Reanimated, { StretchInY } from 'react-native-reanimated'
import { StatusBar, View } from 'react-native'

interface AppLaunchMainProps { }

export const AppLaunchNetworkError: FunctionComponent<AppLaunchMainProps> = () => {
  const styles = makeStyles(darkColors, true)

  const _restartApp = () => {
    restartApp()
  }

  useEffect(() => {
    // StatusBar.setHidden(false)
    StatusBar.setBarStyle('light-content', true)
  }, [])

  return (
    <View style={styles.Container}>
      <Reanimated.View style={styles.ContentContainer} entering={StretchInY.springify()}>
        <CustomLottieView style={styles.NoInternetLottie} source={Lotties.AppNoInternet} autoPlay loop />
        <CustomFastText style={styles.NetworkText}>There seems to be a network error. Please check your internet connection and try again</CustomFastText>
      </Reanimated.View>
      <CustomTouchableOpacity style={styles.RetryContainer} onPress={() => _restartApp()}>
        <CustomFastText style={styles.RetryText}>Retry</CustomFastText>
      </CustomTouchableOpacity>
    </View>
  )
}
