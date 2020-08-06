import * as React from 'react'
import { Image, Text, View } from 'react-native'
import { internetConnectionErrorStateStyles as styles } from './internet-connection-error-state.styles'

export interface InternetConnectionErrorStateProps {
  connectionStatus?: any,
  text?: string
}

/**
 * React.FunctionComponent for your hook(s) needs
 *
 * Component description here for TypeScript tips.
 */
export const InternetConnectionErrorState: React.FunctionComponent<InternetConnectionErrorStateProps> = (
  props,
) => {
  const { connectionStatus } = props

  return (
    <View style={styles.Wrapper}>
      <Image
        style={styles.NoConnectionImage}
        source={require('./assets/no-internet-connection.png')}
      />
      <Text style={styles.ErrorTitle}>No Network Available</Text>
      <Text style={styles.ErrorDetail}>
        Please check your internet connection and{' '}
        <Text
          onPress={() => {
            connectionStatus()
          }}
          style={styles.TryAgain}
        >
          try again.
        </Text>
      </Text>
    </View>
  )
}
