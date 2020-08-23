import * as React from 'react'
import { Image, Text, View, StatusBar } from 'react-native'
import { styles } from './internet-auto-logout.styles'
import { useNavigation } from '@react-navigation/native'

const internetAutoLogout = require('./assets/device-auth.png')

export interface InternetAutoLogoutProps {

}

export const InternetAutoLogout: React.FunctionComponent<InternetAutoLogoutProps> = () => {
  // const { connectionStatus } = props
  const navigation = useNavigation()
  return (
    <View style={styles.Wrapper}>
      <StatusBar hidden={true}/>
      <Image
        style={styles.DeviceAuthImage}
        source={internetAutoLogout}
      />
      <Text style={styles.ErrorTitle}>Multiple Login Found</Text>
      <Text style={styles.ErrorDetail}>
        it seems you logged in multiple device's
      </Text>
      <Text style={styles.ErrorDetail}>
        please{' '}
        <Text onPress={() => { navigation.navigate('GuestLoginUsername') }} style={styles.TryAgain}>login</Text>
        {' '}here
      </Text>
    </View>
  )
}
