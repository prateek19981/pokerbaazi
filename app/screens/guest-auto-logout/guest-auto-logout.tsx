import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './guest-auto-logout.styles'
import { useIsFocused, useNavigation } from '@react-navigation/native'
import { StatusBar } from '@components'
import { CustomImage } from '../../components/custom-image/custom-image'
import { images } from '@utils'
import { colors, Icon } from '@theme'

const guestAutoLogout = images['image_guest_auto_logout']
const pokerBaaziLogo = images['image_pokerbaazi_logo']
const BUTTON_ACTIVE_OPACITY = 0.6

export interface GuestAutoLogoutProps { }

export const GuestAutoLogout: React.FunctionComponent<GuestAutoLogoutProps> = () => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  const goToContactUs = () => {
    navigation.navigate('BrowserView', {
      uri: 'https://www.pokerbaazi.com/support',
      title: 'Contact Us',
    })
  }

  return (
    <View style={styles.Wrapper}>
      <StatusBar hidden={isFocused}/>
      <View style={styles.LogoContainer}>
        <CustomImage style={styles.PokerBaaziImage} source={pokerBaaziLogo}/>
        <Icon name={'pokerbaazi-text'} size={24} color={colors.palette.white} />
      </View>
      <Text style={styles.ErrorTitle}>Logged Out</Text>
      <Text style={styles.ErrorDetail}>
        You have been logged out from this device since you logged in from another device
      </Text>
      <View style={styles.TableTopButtons}>
        <TouchableOpacity
          onPress={() => { navigation.navigate('GuestLoginCredentials') }}
          activeOpacity={BUTTON_ACTIVE_OPACITY}
          style={styles.Button}
        >
          <Text style={styles.ButtonText}>LOGIN AGAIN</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.ErrorDetailSupport}>
        If you did not do this, then kindly{' '}
        <Text onPress={goToContactUs} style={styles.TryAgain}>contact us</Text>
      </Text>
    </View>
  )
}
