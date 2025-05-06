import { DocumentPickerResponse as DPR } from '@react-native-documents/picker'
import React from 'react'

export interface CustomFilePickerProps {
  children?: React.ReactNode
  pickedFile?: (response: DocumentPickerResponse) => void
  style?: object
  isDisabled?: boolean
}

export interface DocumentPickerResponse extends DPR { }