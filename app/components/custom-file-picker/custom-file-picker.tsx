import React, { memo } from 'react'
import * as FileSystem from 'expo-file-system'
import { keepLocalCopy, pick, DocumentPickerResponse } from '@react-native-documents/picker'
import { debounce } from '@utils'

import { CustomTouchableOpacity } from '../custom-native-components'
import { CustomFilePickerProps } from './custom-file-picker.props'

export const CustomFilePicker = memo((props: CustomFilePickerProps) => {
  const pickerHandler = async () => {
    const fileOptions = {
      type: props.type,
      allowMultiSelection: false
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

interface LocalUriResult {
  localUri: string | null
  success: boolean
  reason?: string
  error?: unknown
}

export const getFileLocalUri = async (file: DocumentPickerResponse): Promise<LocalUriResult> => {
  if (!file?.uri) {
    return { success: false, localUri: null, reason: 'MissingUri' }
  }
  try {
    if (file.uri) {
      const info = await FileSystem.getInfoAsync(file.uri)
      if (!info.exists) {
        return { success: false, localUri: null, reason: 'FileNotFound' }
      }
    }
    const response = await keepLocalCopy({
      files: [
        {
          uri: file.uri,
          fileName: file.name ?? 'fallback-name'
        }
      ],
      destination: 'cachesDirectory'
    })
    const localUri = response?.[0]?.localUri
    if (!localUri) {
      return { success: false, localUri: null, reason: 'CopyFailed' }
    }
    return { success: true, localUri }
  } catch (error: any) {
    let reason = 'UnknownError'
    if (error.message?.includes('permission') || error.code === 'EACCES') {
      reason = 'PermissionDenied'
    }
    return {
      success: false,
      localUri: null,
      reason,
      error
    }
  }
}
interface DeleteFileResult {
  success: boolean
  reason?: string
  error?: unknown
}

export const deleteLocallySavedFile = async (uri: string): Promise<DeleteFileResult> => {
  try {
    const fileInfo = await FileSystem.getInfoAsync(uri)
    if (!fileInfo.exists) {
      return {
        success: false,
        reason: 'FileNotFound'
      }
    }
    await FileSystem.deleteAsync(uri, { idempotent: true })
    return { success: true }
  } catch (error: any) {
    let reason = 'UnknownError'

    if (error?.message?.includes('permission') || error?.code === 'EACCES') {
      reason = 'PermissionDenied'
    } else if (error?.code === 'EBUSY') {
      reason = 'FileInUse'
    }

    return {
      success: false,
      reason,
      error
    }
  }
}
