import * as React from 'react'
import { Text, View } from 'react-native'
import { styles } from './guest-auto-logout.styles'
import { useNavigation, useIsFocused } from '@react-navigation/native'
import { StatusBar } from '@components'
import { CustomImage } from '../../components/custom-image/custom-image'
import { images } from '@utils'

const guestAutoLogout = images['image_guest_auto_logout']

export interface GuestAutoLogoutProps { }

export const GuestAutoLogout: React.FunctionComponent<GuestAutoLogoutProps> = () => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()

  return (
    <View style={styles.Wrapper}>
      <StatusBar hidden={isFocused}/>
      <CustomImage
        style={styles.GuestAutoLogoutImage}
        source={guestAutoLogout}
      />
      <Text style={styles.ErrorTitle}>Multiple Login Found</Text>
      <Text style={styles.ErrorDetail}>
        it seems you logged in multiple device's
      </Text>
      <Text style={styles.ErrorDetail}>
        please{' '}
        <Text onPress={() => {
          navigation.navigate('GuestLoginMobileNumber')
        }} style={styles.TryAgain}>login</Text>
        {' '}here
      </Text>
    </View>
  )
}
