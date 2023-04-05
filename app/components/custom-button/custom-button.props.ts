import { ColorValue, TextStyle, ViewStyle } from 'react-native'
import { CustomTouchableOpacityProps } from '../custom-native-components'

export interface CustomButtonProps extends CustomTouchableOpacityProps {
  title: string
  type?: 'solid'|'outline'
  isLoading?: boolean
  loaderColor?: ColorValue
  titleStyle?: TextStyle
  containerStyle?: ViewStyle
  disabledContainerStyle?: ViewStyle
  disabledTitleStyle?: TextStyle
}
