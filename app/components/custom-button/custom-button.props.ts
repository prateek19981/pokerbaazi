import { ColorValue, TextStyle, TouchableOpacityProps, ViewStyle } from 'react-native'

export interface CustomButtonProps extends TouchableOpacityProps{
  title: string
  type?: 'solid'|'outline'
  isLoading?: boolean
  loaderColor?: ColorValue
  titleStyle?: TextStyle
  containerStyle?: ViewStyle
  disabledContainerStyle?: ViewStyle
  disabledTitleStyle?: TextStyle
}
