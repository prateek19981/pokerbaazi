import React from 'react'
import {
  CustomPressable,
  CustomFastText,
  CustomView,
  SwipeModal,
  ModalType,
  CustomImage,
} from '@components'
import { styles } from './raise-a-bug-back-prompt-modal.styles'
import { observer } from 'mobx-react-lite'
import { images } from '@utils'
import { translate } from '@translate'

interface RaiseABugBackPromptModalProps {
  isVisible: boolean
  onYesPress: FunctionType
  onNoPress: FunctionType
}
export const RaiseABugBackPromptModal: React.FC<RaiseABugBackPromptModalProps> = observer((props) => {
  const { onNoPress, onYesPress, isVisible } = props
  return (
    <SwipeModal
      tag={'RaiseABugBackPromptModal'}
      modalType={ModalType.ANIMATED}
      enableSwipe={false}
      isVisible={isVisible}
      slideDirection={'bottom'}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animatedContainerStyle={styles.ModalAnimationContainer}
    >
      <CustomView style={styles.UploadContainer}>
        <CustomImage source={images['image_warning_icon']} style={styles.Image} />
        <CustomFastText style={styles.CancelUploadTextOne}>{translate(`raiseABug.dataNotSaved`)}</CustomFastText>
        <CustomView style={styles.ButtonContainer}>
          <CustomPressable onPress={onYesPress} style={styles.YesButton}>
            <CustomFastText style={styles.YesText}>{translate(`raiseABug.yes`)}</CustomFastText>
          </CustomPressable>
          <CustomPressable onPress={onNoPress} style={styles.NoButton}>
            <CustomFastText style={styles.NoText}>{translate(`raiseABug.no`)}</CustomFastText>
          </CustomPressable>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
