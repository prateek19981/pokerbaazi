import { FastImageProps } from 'react-native-fast-image'

export interface CustomFastImageRef {
  setNativeProps?: (nativeProps: ObjectType) => void
}

export interface CustomFastImageProps extends FastImageProps {

}
