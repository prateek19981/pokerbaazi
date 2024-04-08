import { ImageLibraryOptions, ImagePickerResponse as ImagePickerResponseType } from 'react-native-image-picker'

export interface CustomImagePickerProps extends ImageLibraryOptions {
  children?: any
  pickedImage?: (response) => void
  style?: object
  isEnabled?: boolean
  selectionLimit?: number
  isLoading?: (isLoading: boolean) => void
}
export interface ImagePickerResponse extends ImagePickerResponseType {}
