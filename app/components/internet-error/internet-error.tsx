import * as React from 'react'
import { Text, View } from 'react-native'
import { styles } from './internet-error.styles'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'

const noInternetConnection = images['image_no_internet_connection']

export interface InternetConnectionErrorStateProps {
  onPress?: any,
  title?: string
  detail?: string
  actionText?: string
}

/**
 * React.FunctionComponent for your hook(s) needs
 *
 * Component description here for TypeScript tips.
 */
export const InternetError: React.FunctionComponent<InternetConnectionErrorStateProps> = (
  props,
) => {
  const {
    title = 'No Network Available',
    detail = 'Please check your internet connection and',
    actionText = 'try again.',
    onPress
  } = props

  return (
    <View style={styles.Container}>
      <CustomImage style={styles.NoConnectionImage} source={noInternetConnection} />
      <Text style={styles.ErrorTitle}>{title}</Text>
      <Text style={styles.ErrorDetail}>{`${detail} `}
        <Text onPress={onPress} style={styles.TryAgain}>{actionText}</Text>
      </Text>
    </View>
  )
}
