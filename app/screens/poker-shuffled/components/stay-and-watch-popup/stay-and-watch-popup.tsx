import React from 'react'
import { getImage } from '@assets'
import { CustomFastText, CustomImage, CustomView, CustomTouchableOpacity, SwipeModal } from '@components'
import { styles } from './stay-and-watch-popup.styles'
import { translate } from '@translate'

interface ShareChoicePopupProps {
  isVisible: boolean
  hideStayAndWatchPopup: () => void
  onExit: () => void
  onContinue:  () => void
}

export const StayAndWatchPopup: React.FC<ShareChoicePopupProps> = (props) => {
  const { isVisible, hideStayAndWatchPopup, onExit, onContinue } = props
  const hideModal = (): void => {
    hideStayAndWatchPopup()
  }
  const onExitPress = (): void => {
    onExit()
    hideModal()
  }
  const onContinuePress = (): void => {
    onContinue()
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
        <CustomImage source={getImage('image_more_frames')} style={styles.Image}/>
        <CustomFastText style={styles.HeaderText}>{translate('shuffled.moreAmazingStories')}</CustomFastText>
        <CustomView style={styles.ButtonsContainer}>
          <CustomTouchableOpacity onPress={onExitPress} style={styles.ButtonDark}>
            <CustomFastText style={styles.ButtonTextLight}>{translate('shuffled.exit')}</CustomFastText>
          </CustomTouchableOpacity>
          <CustomTouchableOpacity onPress={onContinuePress} style={styles.ButtonLight}>
            <CustomFastText style={styles.ButtonTextDark}>{translate('shuffled.continue')}</CustomFastText>
          </CustomTouchableOpacity>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
}
