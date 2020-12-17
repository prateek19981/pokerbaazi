import * as React from 'react'
import { useEffect } from 'react'
import { Image, Text, View } from 'react-native'
import { styles } from './guest-auto-logout.styles'
import { useNavigation, useIsFocused } from '@react-navigation/native'
import { StatusBar } from '@components'
// import { useStores } from '@models'
// import { observer } from 'mobx-react-lite'
const guestAutoLogout = require('./assets/guest-auto-logout.png')

export interface GuestAutoLogoutProps {
}

export const GuestAutoLogout: React.FunctionComponent<GuestAutoLogoutProps> = () => {
  const navigation = useNavigation()
  const isFocused = useIsFocused()
  return (
    <View style={styles.Wrapper}>
      <StatusBar hidden={isFocused}/>
      <Image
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
