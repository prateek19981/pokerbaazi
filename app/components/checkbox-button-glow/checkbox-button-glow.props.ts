import { TextStyle, ViewStyle } from 'react-native'

export interface CheckboxButtonGlowProps {
  title: string
  isChecked: boolean
  containerStyle?: ViewStyle
  titleStyle?: TextStyle
  onPress? : () => void
}
