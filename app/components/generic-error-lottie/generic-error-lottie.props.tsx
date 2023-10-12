import { AnimationObject } from '@components'
import { ImageSourcePropType, TextStyle, ViewStyle } from 'react-native'

export interface GenericErrorLottieStateProps {
  lottieSource?: string | AnimationObject | { uri: string }
  onPress?: (...arg) => void,
  title?: string
  detail?: string
  actionText?: string
  isImage?: boolean
  isLottie?: boolean
  containerStyle?: ViewStyle
  lottieRef?: any
  imageRef?: any
  info?: string
  style?: ViewStyle,
  backgroundImage?: ImageSourcePropType,
  errorDetailStyle?: TextStyle,
  errorInfoStyle?: TextStyle,
  buttonStyle?: ViewStyle,
  lottieStyle?: ViewStyle,
  actionTextStyle?: TextStyle
}
