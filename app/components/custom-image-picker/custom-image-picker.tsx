import React, { memo } from 'react'
import { ImageLibraryOptions, launchImageLibrary } from 'react-native-image-picker'
import debounce from 'lodash/debounce'

import { CustomTouchableOpacity } from '../custom-native-components'

import { CustomImagePickerProps } from './custom-image-picker.props'

export const CustomImagePicker = memo((props: CustomImagePickerProps) => {
  const pickerHandler = () => {
    props?.isLoading && props?.isLoading(true)
    const imageOptions: ImageLibraryOptions = { mediaType: 'mixed' }
    if (props.mediaType) imageOptions.mediaType = props.mediaType
    if (props.quality) imageOptions.quality = props.quality
    if (props.maxHeight) imageOptions.maxHeight = props.maxHeight
    if (props.maxWidth) imageOptions.maxWidth = props.maxWidth
    if (props.selectionLimit) imageOptions.selectionLimit = props.selectionLimit
    launchImageLibrary({ ...imageOptions }, (response) => {
      props.pickedImage(response)
      props?.isLoading && props?.isLoading(false)
    })
  }

  const throttlePickerImageHandler = debounce(() => pickerHandler(), 100)

  return (
    <CustomTouchableOpacity onPress={throttlePickerImageHandler} style={props.style} disabled={props.isEnabled}>
      {props.children}
    </CustomTouchableOpacity>
  )
})
