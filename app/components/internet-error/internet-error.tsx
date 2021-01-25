import * as React from 'react'
import { Text, View } from 'react-native'
import { styles } from './internet-error.styles'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'

const noInternetConnection = images['image_no_internet_connection']

export interface InternetConnectionErrorStateProps {
  connectionStatus?: any,
  text?: string
}

/**
 * React.FunctionComponent for your hook(s) needs
 *
 * Component description here for TypeScript tips.
 */
export const InternetError: React.FunctionComponent<InternetConnectionErrorStateProps> = (
  props,
) => {
  const { connectionStatus } = props

  return (
    <View style={styles.Container}>
      <CustomImage
        style={styles.NoConnectionImage}
        source={noInternetConnection}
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
