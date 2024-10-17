import React from 'react'
import { openSettings } from 'react-native-permissions'
import { CustomFastText, CustomTouchableOpacity, CustomView, SwipeModal } from '@components'
import { styles } from './access-required-bottomsheet.styles'
import { translate } from '@translate'

interface AccessRequiredProps{
  isVisible: boolean
  hideModal: () => void
}
export const AccessRequiredBottomSheet: React.FC<AccessRequiredProps> = (props) => {
  const { hideModal, isVisible } = props
  const goToSettings = async (): Promise<void> => {
    await openSettings()
  }
  return (
    <SwipeModal
      enableSwipe={true}
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      isVisible={isVisible}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animationOffset={350}
    >
      <CustomView style={styles.ModalContentContainer}>
        <CustomFastText style={styles.HeaderText}>{translate('shuffled.accessRequired')}</CustomFastText>
        <CustomFastText style={styles.SubText}>{translate('shuffled.enableGalleryAccess')}</CustomFastText>
        <CustomTouchableOpacity onPress={goToSettings} style={styles.ButtonContainer}>
          <CustomFastText style={styles.ButtonText}>{translate('shuffled.goSettings')}</CustomFastText>
        </CustomTouchableOpacity>
      </CustomView>
    </SwipeModal>
  )
}
