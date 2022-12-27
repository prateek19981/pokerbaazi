import React from 'react'
import { View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'

import { ButtonType, CustomImage, CustomPressable, CustomText, StatusBar } from '@components'
import { images } from '@utils'
import { colors, Icon } from '@theme'
import { config } from '@config'

import { styles } from './guest-auto-logout.styles'

export interface GuestAutoLogoutProps { }

export const GuestAutoLogout: React.FunctionComponent<GuestAutoLogoutProps> = () => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const goToContactUs = () => {
    navigation.navigate('GuestBrowserView', {
      uri: config.SUPPORT,
      title: 'Contact Us',
    })
  }

  return (
    <View style={styles.Wrapper}>
      <StatusBar hidden={isFocused}/>
      <View style={styles.LogoContainer}>
        <CustomImage style={styles.PokerBaaziImage} source={images['image_pokerbaazi_logo']}/>
        <Icon name={'pokerbaazi-text'} size={24} color={colors.palette.white} />
      </View>
      <CustomText style={styles.ErrorTitle}>Logged Out</CustomText>
      <CustomText style={styles.ErrorDetail}>
        You have been logged out from this device since you logged in from another device
      </CustomText>
      <View style={styles.TableTopButtons}>
        <CustomPressable buttonType={ButtonType.LARGE} style={styles.Button} onPress={() => { navigation.navigate('GuestLoginMobileNumber') }}>
          <CustomText style={styles.ButtonText}>LOGIN AGAIN</CustomText>
        </CustomPressable>
      </View>
      <CustomText style={styles.ErrorDetailSupport}>
        If you did not do this, then kindly{' '}
        <CustomText onPress={goToContactUs} style={styles.TryAgain}>contact us</CustomText>
      </CustomText>
    </View>
  )
}
