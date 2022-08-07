import { ViewStyle, ImageStyle, StyleProp } from 'react-native'
import { CustomFastImageProps } from '../custom-fast-image'
import { Source } from 'react-native-fast-image'

export interface CustomImageRef {
  setNativeProps?: (nativeProps: ObjectType) => void
}

export interface CustomImageProps extends CustomFastImageProps {
  source : CustomImageSourceType
  style? : ImageStyle | StyleProp<any>
  height? : number
  width? : number
  placeholder? : Source | number
  containerStyle? : ViewStyle
  ref? : CustomImageRef
  fadeDuration? : number
}
