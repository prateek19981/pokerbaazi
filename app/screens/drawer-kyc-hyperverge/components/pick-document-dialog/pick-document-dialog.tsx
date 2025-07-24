import React from 'react'
import { observer } from 'mobx-react-lite'

import { CustomFilePicker, CustomImage, CustomImagePicker, CustomText, CustomView, DocumentPicker, SwipeModal } from '@components'
import { images } from '@utils'
import { useTheme } from '@theme'

import { makeStyles } from './pick-document-dialog.styles'
import { Device } from '@baazi-games/rn-utils-device'
import { getImage } from '@assets'
import { types } from '@react-native-documents/picker'

interface BannedStateDialogProps {
  isVisible: boolean
  onClose: FunctionType
  imageHandler: FunctionType
  fileHandler: FunctionType
}
export const PickDocumentDialog: React.FunctionComponent<BannedStateDialogProps> = observer((props) => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)
  const { isVisible, onClose: onModalHide, imageHandler, fileHandler } = props

  return (
    <SwipeModal
      tag={'PickDocumentDialog'}
      isVisible={isVisible}
      onBackdropPress={onModalHide}
      slideDirection={'bottom'}
      onModalHide={onModalHide}
      // onModalClosing={onModalHide}
      animationOffset={-500}
      showHeader={false}
      containerStyle={styles.ModalContainer}
      enableSwipe={true}
    >
      <CustomView style={styles.DetailsContainer}>
        <CustomText style={styles.InfoDetailText}>{'Choose documents from'}</CustomText>

        <CustomView style={styles.Row}>
          <CustomImagePicker
            style={[styles.ButtonStyle, styles.ButtonMarginRight]}
            mediaType={'photo'}
            quality={1}
            pickedImage={imageHandler}
            maxHeight={1450}
            maxWidth={1080}
          >
            <CustomImage source={getImage('image_kyc_gallery_icon')} style={styles.ButtonIcon} />
            <CustomText style={styles.ButtonText}>{Device.isIOS ? 'Photos' : 'Gallery'}</CustomText>
          </CustomImagePicker>
          <CustomFilePicker
            type={[types.images, types.pdf]}
            pickedFile={fileHandler}
            isDisabled={false}
            style={styles.ButtonStyle}
          >
            <CustomImage source={getImage('image_kyc_files_icon')} style={styles.ButtonIcon} />
            <CustomText style={styles.ButtonText}>{'Files'}</CustomText>
          </CustomFilePicker>
        </CustomView>
      </CustomView>
    </SwipeModal>
  )
})
