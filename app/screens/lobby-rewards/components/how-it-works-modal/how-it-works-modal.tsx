import React from 'react'
import { View } from 'react-native'

import { CustomText, CustomTouchableOpacity, Icon, SwipeModal } from '@components'
import { colors } from '@theme'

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
      tag={'RAFHowItWorksModal'}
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
          <CustomTouchableOpacity onPress={onModalClose}>
            <Icon name={'header-cross'} size={30} color={colors.palette.greyC9} />
          </CustomTouchableOpacity>
        </View>
        <View style={styles.ModalContentContainer}>
          <CustomText>To Be Finalized yet.....</CustomText>
        </View>
      </View>
    </SwipeModal>
  )
}
