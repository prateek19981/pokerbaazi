import React from 'react'
import { getImage } from '@assets'
import { CustomFastText, CustomImage, CustomView, CustomTouchableOpacity, SwipeModal } from '@components'
import { styles } from './share-choice-popup.styles'
import { translate } from '@translate'
interface ShareChoicePopupProps {
  isVisible: boolean
  hideShareChoicePopup: () => void
  onShareSingle:  () => Promise<void>
  onShareFull: () => Promise<void>
}

export const ShareChoicePopup: React.FC<ShareChoicePopupProps> = (props) => {
  const { isVisible, hideShareChoicePopup, onShareFull, onShareSingle } = props
  const hideModal = (): void => {
    hideShareChoicePopup()
  }
  const onSinglePress = async (): Promise<void> => {
    await onShareSingle()
    hideModal()
  }
  const onFullPress = async (): Promise<void> => {
    await onShareFull()
    hideModal()
  }
  return (
    <SwipeModal
      enableSwipe={false}
      onBackdropPress={hideModal}
      onModalHide={hideModal}
      isVisible={isVisible}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animationOffset={350}
    >
      <CustomView style={styles.Container}>
        <CustomFastText style={styles.HeaderText}>{translate('shuffled.shareStoryModal')}</CustomFastText>
        <CustomView style={styles.ButtonsContainer}>
          <CustomTouchableOpacity onPress={onSinglePress} style={styles.Button}>
            <CustomView style={styles.IconContainer}>
              <CustomImage source={getImage('image_share_single')} style={styles.Icon} />
            </CustomView>
            <CustomFastText style={styles.ButtonText}>{translate('shuffled.shareThisStory')}</CustomFastText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={onFullPress} style={styles.Button}>
            <CustomView style={styles.IconContainer}>
              <CustomImage source={getImage('image_share_full')} style={styles.Icon} />
            </CustomView>
            <CustomFastText style={styles.ButtonText}>{translate('shuffled.shareAllStory')}</CustomFastText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
}
