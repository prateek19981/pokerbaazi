import * as React from 'react'
import { Image, Text, View, StatusBar } from 'react-native'
import { styles } from './device-auth.styles'
import { useNavigation } from '@react-navigation/native'

const deviceAuth = require('./assets/device-auth.png')

export interface DeviceAuthProps {

}

/**
 * React.FunctionComponent for your hook(s) needs
 *
 * Component description here for TypeScript tips.
 */
export const DeviceAuth: React.FunctionComponent<DeviceAuthProps> = () => {
  // const { connectionStatus } = props
  const navigation = useNavigation()
  return (
    <View style={styles.Wrapper}>
      <StatusBar hidden={true}/>
      <Image
        style={styles.DeviceAuthImage}
        source={deviceAuth}
      />
      <Text style={styles.ErrorTitle}>Multiple Login Found</Text>
      <Text style={styles.ErrorDetail}>
        it seems you logged in multiple device's
      </Text>
      <Text style={styles.ErrorDetail}>
        please{' '}
        <Text
          onPress={() => {
            navigation.navigate('GuestLoginUsername')
          }}
          style={styles.TryAgain}
        >
          login
        </Text>
        {' '}here
      </Text>
    </View>
  )
}
