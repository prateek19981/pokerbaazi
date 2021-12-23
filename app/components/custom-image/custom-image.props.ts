import { ViewStyle } from 'react-native'
import { FastImageProps, Source } from 'react-native-fast-image'

export interface CustomImageRef {
  setNativeProps?: (nativeProps: ObjectType) => void
}

export interface CustomImageProps extends FastImageProps {
  source : { uri: string, isLocal?: boolean }
  placeholder? : Source | number
  containerStyle? : ViewStyle
  ref? : CustomImageRef
}
