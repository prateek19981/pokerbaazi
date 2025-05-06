import React, { memo } from 'react'
import { pick } from '@react-native-documents/picker'
import { debounce } from '@utils'

import { CustomTouchableOpacity } from '../custom-native-components'
import { CustomFilePickerProps } from './custom-file-picker.props'

export const CustomFilePicker = memo((props: CustomFilePickerProps) => {
  const pickerHandler = async () => {
    const fileOptions = {
      type: props.type,
      allowMultiSelection: false,
    }
    const res = await pick(fileOptions)
    props.pickedFile(res)
  }

  const throttlePickerImageHandler = debounce(() => pickerHandler(), 100)

  return (
    <CustomTouchableOpacity onPress={throttlePickerImageHandler} style={props.style} disabled={props.isDisabled}>
      {props.children}
    </CustomTouchableOpacity>
  )
})