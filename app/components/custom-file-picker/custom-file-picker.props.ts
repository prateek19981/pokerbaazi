import { DocumentPickerOptions, DocumentPickerResponse as DocumentPickerResponseType } from 'react-native-document-picker'

export interface CustomFilePickerProps extends DocumentPickerOptions<any> {
  children?: any
  pickedFile?: (response) => void
  style?: object
  isDisabled?: boolean
}

export interface DocumentPickerResponse extends DocumentPickerResponseType {}
