import * as React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'

import { styles } from './internet-slow.styles'

import CloseButton from './assets/close-button-icon.svg'

const slowConnection = require('./assets/slow-connection.png')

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
        <Image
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
          <CloseButton style={styles.CloseButton}/>
        </TouchableOpacity>
      </View>
    </View>
  )
}
