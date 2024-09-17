import React, { useCallback, useEffect } from 'react'
import { View, BackHandler } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'

import { AppLogo, CustomText, CustomPressable, StatusBar, ButtonType } from '@components'
import { config } from '@config'
import { Device } from '@utils'

import { styles } from './guest-auto-logout.styles'

export type GuestAutoLogoutProps = object

export const GuestAutoLogout: React.FunctionComponent<GuestAutoLogoutProps> = () => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const goToContactUs = (): void => {
    navigation.navigate('GuestBrowserView', {
      uri: config.SUPPORT,
      title: 'Contact Us',
      avoidKeyboard: Device.isAndroid
    })
  }

  const handleBackPress = useCallback((): boolean => {
    navigation.navigate('GuestLoginMobileNumber')
    return true
  }, [navigation])

  useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', handleBackPress)
    return (): void => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackPress)
    }
  }, [handleBackPress])

  return (
    <View style={styles.Wrapper}>
      <StatusBar hidden={isFocused} />
      <AppLogo showSubTitle={false} />
      <CustomText style={styles.ErrorTitle}>Logged Out</CustomText>
      <CustomText style={styles.ErrorDetail}>You have been logged out from this device since you logged in from another device</CustomText>
      <View style={styles.TableTopButtons}>
        <CustomPressable buttonType={ButtonType.LARGE} style={styles.Button} onPress={() => navigation.navigate('GuestLoginMobileNumber')}>
          <CustomText style={styles.ButtonText}>LOGIN AGAIN</CustomText>
        </CustomPressable>
      </View>
      <CustomText style={styles.ErrorDetailSupport}>
        If you did not do this, then kindly{' '}
        <CustomText onPress={goToContactUs} style={styles.TryAgain}>
          contact us
        </CustomText>
      </CustomText>
    </View>
  )
}
