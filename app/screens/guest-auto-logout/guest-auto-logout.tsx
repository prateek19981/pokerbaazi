import React from 'react'
import { Text, View } from 'react-native'
import { useIsFocused, useNavigation } from '@react-navigation/native'

import { StatusBar, CustomImage, CustomTouchableOpacity } from '@components'
import { images } from '@utils'
import { colors, Icon } from '@theme'
import { config } from '@config'
import { styles } from './guest-auto-logout.styles'

export interface GuestAutoLogoutProps { }

export const GuestAutoLogout: React.FunctionComponent<GuestAutoLogoutProps> = () => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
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
      <Text style={styles.ErrorTitle}>Logged Out</Text>
      <Text style={styles.ErrorDetail}>
        You have been logged out from this device since you logged in from another device
      </Text>
      <View style={styles.TableTopButtons}>
        <CustomTouchableOpacity style={styles.Button} onPress={() => { navigation.navigate('GuestLoginMobileNumber') }}>
          <Text style={styles.ButtonText}>LOGIN AGAIN</Text>
        </CustomTouchableOpacity>
      </View>
      <Text style={styles.ErrorDetailSupport}>
        If you did not do this, then kindly{' '}
        <Text onPress={goToContactUs} style={styles.TryAgain}>contact us</Text>
      </Text>
    </View>
  )
}
