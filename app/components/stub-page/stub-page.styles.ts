import { ViewStyle, TextStyle } from 'react-native'
import { colors, typography } from '../../theme'

export const styles = {

  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  Caption: {
    lineHeight: 48,
    fontSize: 18,
    fontWeight: 'bold',
  } as TextStyle,

  HeaderIcons: {
    flexDirection: 'row'
  } as ViewStyle,

}
