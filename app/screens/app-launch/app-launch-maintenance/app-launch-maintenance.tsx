import React, { useRef } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'

import { ButtonType, CustomFastText, CustomLottieView, CustomPressable, ScreenHeader } from '@components'
import { CodePush, MaintenanceDataInterface } from '@services'
import { Lotties } from '@assets'

import { makeStyles } from './app-launch-maintenance.styles'

interface AppLaunchMaintenanceProps {
  route: any
}

export const AppLaunchMaintenance = (props:AppLaunchMaintenanceProps) => {

  const { route } = props
  const maintenanceData: MaintenanceDataInterface = route?.params?.maintenanceData || {}

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const restartApp = useRef(() => CodePush.restartApp(false)).current

  return (
    <View style={styles.Container}>
      <ScreenHeader leftComponent={<></>} containerStyle={styles.HeaderContainer}/>
      <View style={styles.MaintenanceDataContainer}>
        <CustomFastText style={styles.MaintenanceDialogTitle}>{maintenanceData?.messageTitle}</CustomFastText>
        <CustomLottieView style={styles.MaintenanceImage} source={Lotties.AppMaintenance} autoPlay loop />
        <CustomFastText style={styles.MaintenanceDialogDescription}>{maintenanceData?.messageDescription}</CustomFastText>
      </View>
      <CustomPressable buttonType={ButtonType.LARGE} style={styles.TryAgain} onPress={restartApp}>
        <CustomFastText style={styles.TryAgainText}>TRY AGAIN</CustomFastText>
      </CustomPressable>
    </View>
  )
}
