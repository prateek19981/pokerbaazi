import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export interface CheckButtonGlowProps {
  title: string
  isChecked: boolean
  containerStyle?: ViewStyle
  titleStyle?: TextStyle
  onPress? : () => void,
  imageStyle?: ImageStyle
}
