import { ImageSourcePropType, TextStyle, ViewStyle } from 'react-native'

export interface GenericErrorLottieStateProps {
  lottieSource?: any
  onPress?: (...arg: any[]) => void
  title?: string
  detail?: string
  actionText?: string
  isImage?: boolean
  isLottie?: boolean
  containerStyle?: ViewStyle
  lottieRef?: any
  imageRef?: any
  info?: string
  style?: ViewStyle
  backgroundImage?: ImageSourcePropType
  errorDetailStyle?: TextStyle
  errorInfoStyle?: TextStyle
  buttonStyle?: ViewStyle
  lottieStyle?: ViewStyle
  actionTextStyle?: TextStyle
  titleStyle?: TextStyle
  onMount?: () => void
}
