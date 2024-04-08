import React from 'react'
import {
  CustomPressable,
  CustomFastText,
  CustomView,
  SwipeModal,
  ModalType,
  CustomImage,
  ProgressBar,
  Icon,
  CustomLottieView,
} from '@components'
import { styles } from './raise-a-bug-uploading-modal.styles'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { Device, images } from '@utils'
import { translate } from '@translate'
import { colors } from '@theme'
import { Lotties } from '@assets'

interface RaiseABugUploadingModalProps {
  isVisible: boolean
  onCancelUpload: FunctionType
}
interface BugLimitExhaustedModalProps {
  isVisible: boolean
  onYesPress: FunctionType
  onNoPress: FunctionType
}

export const RaiseABugUploadingModal: React.FC<RaiseABugUploadingModalProps> = observer(({ isVisible, onCancelUpload }) => {
  const store = useStores()
  const { totalMediaFiles, uploadedMediaFiles } = store?.RaiseABugStore || {}
  const count = `(${uploadedMediaFiles}/${totalMediaFiles})`
  const progress = (uploadedMediaFiles * 100) / totalMediaFiles || 5
  return (
    <SwipeModal
      tag={'BugUploadingModal'}
      modalType={ModalType.ANIMATED}
      enableSwipe={false}
      isVisible={isVisible}
      slideDirection={'bottom'}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      animatedContainerStyle={styles.ModalAnimationContainer}
    >
      <CustomView style={styles.UploaderContainer}>
        <CustomPressable style={styles.CrossContainer} onPress={onCancelUpload}>
          <Icon name={'header-cross'} size={20} color={colors.palette.black00} />
        </CustomPressable>
        <CustomView style={styles.LottieBackgroundContainer}>
          <CustomView style={styles.LottieBackground}/>
          <CustomLottieView source={Lotties.Uploading} style={styles.Lottie} loop={true} autoPlay={true} />
        </CustomView>
        <CustomFastText style={styles.UploadingDocsText}>{translate(`raiseABug.uploadingDocs`)}</CustomFastText>
        <CustomView style={styles.ProgressContainer}>
          <ProgressBar progress={progress} width={Device.windowWidth - 75} progressStyle={styles.ProgressStyle} />
          <CustomFastText style={styles.CountText}>{count}</CustomFastText>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})

export const BugUploadCancelChoice: React.FC<BugLimitExhaustedModalProps> = observer((props) => {
  const { onNoPress, onYesPress, isVisible } = props
  return (
    <SwipeModal
      tag={'BugLimitExhaustedModal'}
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
        <CustomFastText style={styles.CancelUploadTextOne}>{translate(`raiseABug.requestAlmostComplete`)}</CustomFastText>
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
