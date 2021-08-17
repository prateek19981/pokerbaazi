import React, { memo } from 'react'
import { launchImageLibrary } from 'react-native-image-picker'
import { TouchableOpacity } from 'react-native'
import debounce from 'lodash/debounce'

import { config } from '@config'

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

  const throttlePickerImageHandler = debounce(() => pickerHandler(), 1000)

  return <TouchableOpacity
    onPress={throttlePickerImageHandler}
    style={props.style}
    disabled={props.isEnabled}
    activeOpacity={config.BUTTON_ACTIVE_OPACITY}
  >
    {props.children}
  </TouchableOpacity>
})
