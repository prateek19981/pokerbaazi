import React, { useCallback, useRef } from 'react'
import { BackHandler, View } from 'react-native'
import { useTheme } from '@theme'

import { ButtonType, CustomFastText, CustomLottieView, CustomPressable, ScreenHeader } from '@components'
import { MaintenanceDataInterface } from '@services'
import { Lotties } from '@assets'
import {restartApp} from '@services'

import { makeStyles } from './app-launch-maintenance.styles'
import { useFocusEffect } from '@react-navigation/native'

interface AppLaunchMaintenanceProps {
  route: any
}

export const AppLaunchMaintenance = (props: AppLaunchMaintenanceProps) => {

  const { route } = props
  const maintenanceData: MaintenanceDataInterface = route?.params?.maintenanceData || {}

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const _restartApp = useRef(() => restartApp()).current

  useFocusEffect(
    useCallback(() => {
      const onBackPress = () => true // Prevent back button press

      BackHandler.addEventListener('hardwareBackPress', onBackPress)

      return () => BackHandler.removeEventListener('hardwareBackPress', onBackPress)
    }, [])
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader leftComponent={<></>} containerStyle={styles.HeaderContainer}/>
      <View style={styles.MaintenanceDataContainer}>
        <CustomFastText style={styles.MaintenanceDialogTitle}>{maintenanceData?.messageTitle}</CustomFastText>
        <CustomLottieView style={styles.MaintenanceImage} source={Lotties.AppMaintenance} autoPlay loop />
        <CustomFastText style={styles.MaintenanceDialogDescription}>{maintenanceData?.messageDescription}</CustomFastText>
      </View>
      <CustomPressable buttonType={ButtonType.LARGE} style={styles.TryAgain} onPress={_restartApp}>
        <CustomFastText style={styles.TryAgainText}>TRY AGAIN</CustomFastText>
      </CustomPressable>
    </View>
  )
}
