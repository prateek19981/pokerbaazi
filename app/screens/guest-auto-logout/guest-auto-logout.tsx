import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'
import { styles } from './guest-auto-logout.styles'
import { useNavigation, useIsFocused } from '@react-navigation/native'
import { ScreenHeader, StatusBar } from '@components'
import { CustomImage } from '../../components/custom-image/custom-image'
import { Device, images } from '@utils'
import { SafeAreaView } from 'react-native-safe-area-context'

const guestAutoLogout = images['image_guest_auto_logout']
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
      <CustomImage
        style={styles.GuestAutoLogoutImage}
        source={guestAutoLogout}
      />
      <Text style={styles.ErrorTitle}>Logged Out</Text>
      <Text style={styles.ErrorDetail}>
        You have been logged out from this device since you logged in from another device
      </Text>
      <View style={styles.TableTopButtons}>
        <TouchableOpacity
          onPress={() => { navigation.navigate('GuestLoginMobileNumber') }}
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
