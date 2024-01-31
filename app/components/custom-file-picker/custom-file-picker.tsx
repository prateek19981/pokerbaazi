import React, { memo } from 'react'
import DocumentsPicker, { DocumentPickerOptions } from 'react-native-document-picker'
import { debounce } from '@utils'

import { CustomTouchableOpacity } from '../custom-native-components'

import { CustomFilePickerProps } from './custom-file-picker.props'
export const CustomFilePicker = memo((props: CustomFilePickerProps) => {

  const pickerHandler = async () => {
    const fileOptions: DocumentPickerOptions<any> = {
      type: props.type,
      allowMultiSelection: false,
    }
    const res = await DocumentsPicker.pick(fileOptions)
    props.pickedFile(res)
  }

  const throttlePickerImageHandler = debounce(() => pickerHandler(), 100)

  return (
    <CustomTouchableOpacity onPress={throttlePickerImageHandler} style={props.style} disabled={props.isDisabled}>
      {props.children}
    </CustomTouchableOpacity>
  )
})
export const DocumentPicker = DocumentsPicker
