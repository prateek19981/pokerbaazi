import * as React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import Modal from 'react-native-modal'

import { internetConnectionModalStyles as styles } from './internet-connection-modal.styles'

import CloseButton from './assets/close-button-icon.svg'

export interface InternetConnectionErrorStateProps {
  visible
  onClose
}

export const InternetConnectionModal: React.FunctionComponent<InternetConnectionErrorStateProps> = (
  props,
) => {
  const { visible, onClose } = props

  return (
    <Modal isVisible={visible} style={styles.ModalStyle} coverScreen={false} hasBackdrop={false}>
      <View style={styles.Wrapper}>
        <Image
          style={styles.SlowConnectionImage}
          source={require('./assets/slow-connection.png')}
        />
        <View style={styles.SlowConnectionTitleContainer}>
          <Text style={styles.SlowConnectionTitle}>No Network Available</Text>
          <Text onPress={() => {}} style={styles.SlowConnectionSubTitle}>
            Please check your internet connection.
          </Text>
        </View>
        <TouchableOpacity style={styles.CloseIconContainer} onPress={onClose}>
          <CloseButton style={styles.CloseButton} />
        </TouchableOpacity>
      </View>
    </Modal>
  )
}
