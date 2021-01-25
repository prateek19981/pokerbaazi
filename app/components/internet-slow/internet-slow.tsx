import * as React from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

import { styles } from './internet-slow.styles'
import { Icon } from '@theme'
import { CustomImage } from '../custom-image/custom-image'
import { images } from '@utils'

const slowConnection = images['image_slow_connection']

export interface InternetConnectionModalProps {
  onClose
}

export const InternetSlow: React.FunctionComponent<InternetConnectionModalProps> = (
  props,
) => {
  const { onClose } = props

  return (
    <View style={styles.Container}>
      <View style={styles.ContentContainer}>
        <CustomImage
          style={styles.SlowConnectionImage}
          source={slowConnection}
        />
        <View style={styles.SlowConnectionTitleContainer}>
          <Text style={styles.SlowConnectionTitle}>No Network Available</Text>
          <Text onPress={() => {
          }} style={styles.SlowConnectionSubTitle}>
            Please check your internet connection.
          </Text>
        </View>
        <TouchableOpacity style={styles.CloseIconContainer} onPress={onClose}>
          <Icon name={'header-cross'} style={styles.CloseButton} size={20}/>
        </TouchableOpacity>
      </View>
    </View>
  )
}
