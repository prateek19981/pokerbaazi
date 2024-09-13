import { RefObject } from 'react'
import { ImageStyle, StyleProp, TextStyle, ViewStyle } from 'react-native'
import { CustomLottieSource, CustomLottieViewRef } from '../custom-lottie-view'
import { CustomImageSource } from '../custom-native-components'

export interface GenericErrorLottieStateProps {
  lottieSource?: CustomImageSource | CustomLottieSource
  onPress?: (...arg: any[]) => void
  title?: string
  detail?: string
  actionText?: string
  isImage?: boolean
  isLottie?: boolean
  containerStyle?: ViewStyle
  lottieRef?: RefObject<CustomLottieViewRef>
  imageRef?: any
  info?: string
  style?: ImageStyle
  backgroundImage?: CustomImageSource
  errorDetailStyle?: StyleProp<TextStyle>
  errorInfoStyle?: StyleProp<TextStyle>
  buttonStyle?: StyleProp<ViewStyle>
  lottieStyle?: StyleProp<ViewStyle>
  actionTextStyle?: StyleProp<TextStyle>
  titleStyle?: StyleProp<TextStyle>
  onMount?: () => void
}
