import React, { FunctionComponent, useRef } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'

import { makeStyles } from './app-launch-maintenance.styles'
import { ButtonType, CustomLottieView, CustomPressable, CustomText, ScreenHeader } from '@components'
import { CodePush, MaintenanceDataInterface } from '@services'
import { Lotties } from '@assets'

interface AppLaunchMaintenanceProps {
  route: any
}

export const AppLaunchMaintenance: FunctionComponent<AppLaunchMaintenanceProps> = (props) => {

  const { route } = props
  const maintenanceData: MaintenanceDataInterface = route?.params?.maintenanceData || {}

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const restartApp = useRef(() => CodePush.restartApp(false)).current

  return (
    <View style={styles.Container}>
      <ScreenHeader leftComponent={<></>} containerStyle={styles.HeaderContainer}/>
      <View style={styles.MaintenanceDataContainer}>
        <CustomText style={styles.MaintenanceDialogTitle}>{maintenanceData?.messageTitle}</CustomText>
        <CustomLottieView style={styles.MaintenanceImage} source={Lotties.AppMaintenance} autoPlay loop />
        <CustomText style={styles.MaintenanceDialogDescription}>{maintenanceData?.messageDescription}</CustomText>
      </View>
      <CustomPressable buttonType={ButtonType.LARGE} style={styles.TryAgain} onPress={restartApp}>
        <CustomText style={styles.TryAgainText}>TRY AGAIN</CustomText>
      </CustomPressable>
    </View>
  )
}
