import React from 'react'
import { View, Text, TouchableOpacity } from 'react-native'

import { SwipeModal } from '@components'
import { colors, Icon } from '@theme'
import { config } from '@config'

import { styles } from './how-it-works-modal.styles'

export interface HowItWorksModalProps {
  visible: boolean
  onBackDropPress: (value) => void
}

export const HowItWorksModal: React.FunctionComponent<HowItWorksModalProps> = (props) => {

  const { visible, onBackDropPress } = props

  const onModalClose = () => {
    onBackDropPress(false)
  }

  return (
    <SwipeModal
      isVisible={visible}
      showHeader={false}
      contentContainerStyle={styles.SwipeContentStyle}
      containerStyle={styles.SwipeContainerStyle}
      enableSwipe={true}
      animationDuration={150}
      onBackdropPress={onModalClose}
      onModalClosing={onModalClose}
    >
      <View style={styles.Container}>
        <View style={styles.CrossIconContainer}>
          <TouchableOpacity activeOpacity={config.BUTTON_ACTIVE_OPACITY} onPress={onModalClose}>
            <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} />
          </TouchableOpacity>
        </View>
        <View style={styles.ModalContentContainer}>
          <Text>To Be Finalized yet.....</Text>
        </View>
      </View>
    </SwipeModal>
  )
}
