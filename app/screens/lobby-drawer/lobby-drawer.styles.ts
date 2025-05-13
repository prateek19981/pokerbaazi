import { ViewStyle } from 'react-native'
import { createStyleSheet } from '@theme'
import { Device } from '@utils'

export const makeStyles = createStyleSheet((colors, _isDark) => ({

  ModalContainer: {
    width: 300
  } as ViewStyle,

  Container: {
    height: Device.screenHeight,
    backgroundColor: colors.cardViewBackgroundColor
  } as ViewStyle,

  Divider: {
    width: '100%',
    backgroundColor: colors.palette.black10,
    height: 1
  } as ViewStyle

}))
