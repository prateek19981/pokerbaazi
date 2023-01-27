import React from 'react'
import { Image, View } from 'react-native'

import { CustomImagePicker, CustomText, Icon } from '@components'
import { useTheme } from '@theme'

import { makeStyles } from './image-picker.styles'

interface ImagePickerProps {
  onCancel: () => void
  onSelect: (info: any) => void
  selectedImage: any
  isDisabled: boolean
  titleText: string
  descriptionText?: string
  style?: any
}

export const ImagePicker: React.FunctionComponent<ImagePickerProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    onCancel,
    onSelect,
    selectedImage,
    isDisabled = true,
    titleText = 'Image',
    descriptionText = '',
    style = {}
  } = props

  const imageHandler = (response) => {
    if (!response.didCancel && response.assets?.length) {
      const imageData = response.assets[0]
      onSelect({
        uri: imageData.uri,
        size: (imageData.fileSize * 0.000001).toFixed(2)
      })
    } else if (!selectedImage.uri) {
      onCancel()
    }
  }

  return (
    <View style={[styles.UploadBackDocument, style]}>
      <CustomImagePicker
        style={[styles.UploadDocumentButton, !selectedImage.uri && styles.UploadDocumentButtonBorder]}
        mediaType={'photo'}
        quality={1}
        pickedImage={imageHandler}
        isEnabled={isDisabled}
        maxHeight={500}
        maxWidth={500}
      >
        {selectedImage.uri ? (
          <Image source={{ uri: selectedImage.uri }} style={styles.UploadDocumentUploadedImage} />
        ) : (
          <>
            <Icon name={'addition-rounded'} size={24} color={isDark ? colors.palette.whiteEA : colors.palette.blue04} />
            <CustomText style={styles.UploadDocumentButtonTitle}>{titleText}</CustomText>
          </>
        )}
      </CustomImagePicker>
      {!!descriptionText && <CustomText style={styles.ErrorText}>{descriptionText}</CustomText>}
    </View>
  )
}
