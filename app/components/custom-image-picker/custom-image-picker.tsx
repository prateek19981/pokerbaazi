import React, { memo } from 'react'
import { launchImageLibrary } from 'react-native-image-picker'
import debounce from 'lodash/debounce'

import { CustomTouchableOpacity } from '../custom-native-components'

import { CustomImagePickerProps } from './custom-image-picker.props'

export const CustomImagePicker = memo((props: CustomImagePickerProps) => {

  const pickerHandler = () => {
    launchImageLibrary({
      mediaType: props.mediaType,
      quality: props.quality,
    }, (response) => {
      props.pickedImage(response)
    })
  }

  const throttlePickerImageHandler = debounce(() => pickerHandler(), 100)

  return (
    <CustomTouchableOpacity onPress={throttlePickerImageHandler} style={props.style} disabled={props.isEnabled}>
      {props.children}
    </CustomTouchableOpacity>
  )
})
