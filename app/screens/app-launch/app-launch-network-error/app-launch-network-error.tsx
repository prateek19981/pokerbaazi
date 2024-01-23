import React, { FunctionComponent } from 'react'
import { View } from 'react-native'

import { CustomLottieView, CustomPressable, CustomText } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './app-launch-network-error.styles'
import { CodePush } from '@services'
import { Lotties } from '@assets'

interface AppLaunchMainProps {}

export const AppLaunchNetworkError: FunctionComponent<AppLaunchMainProps> = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.Container}>
      <CustomLottieView style={styles.NoInternetLottie} source={Lotties.AppNoInternet} autoPlay loop />
      <CustomText style={styles.RetryText}>Network Error</CustomText>
      <CustomPressable style={styles.RetryContainer} onPress={() => CodePush.restartApp(false)}>
        <CustomText style={styles.RetryText}>Retry</CustomText>
      </CustomPressable>
    </View>
  )
}
