import React, { FunctionComponent, useRef } from 'react'
import { View } from 'react-native'
import { useTheme } from '@theme'

import { makeStyles } from './app-launch-maintenance.styles'
import { ButtonType, CustomLottieView, CustomPressable, CustomText, ScreenHeader } from '@components'
import { CodePush } from '@utils'
import LottieMaintenance from './assets/lottie-maintenance.json'
import { MaintenanceDataInterface } from '@services'

interface AppLaunchMaintenanceProps {
  route: any
}

export const AppLaunchMaintenance: FunctionComponent<AppLaunchMaintenanceProps> = (props) => {

  const { route } = props
  const maintenanceData: MaintenanceDataInterface = route?.params?.maintenanceData || {}

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const restartApp = useRef(() => {
    CodePush.restartApp(false)
  }).current

  return (
    <View style={styles.Container}>
      <View style={styles.MaintenanceDataContainer}>
        <ScreenHeader leftComponent={<></>} containerStyle={styles.HeaderContainer}/>
        <CustomText style={styles.MaintenanceDialogTitle}>{maintenanceData?.messageTitle}</CustomText>
        <View style={styles.MaintenanceImageContainer}>
          <CustomLottieView style={styles.MaintenanceImage} source={LottieMaintenance} autoPlay loop />
        </View>
        <CustomText style={styles.MaintenanceDialogDescription}>{maintenanceData?.messageDescription}</CustomText>
      </View>
      <CustomPressable buttonType={ButtonType.LARGE} style={styles.TryAgain} onPress={restartApp}>
        <CustomText style={styles.TryAgainText}>TRY AGAIN</CustomText>
      </CustomPressable>
    </View>
  )
}
