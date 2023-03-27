import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Timer: {
    color: colors.palette.black00,
  } as TextStyle,

  UpdateNudgeContainer: {
    paddingRight: 10,
    backgroundColor: isDark ? colors.palette.blackT85 : colors.palette.white,
    bottom: Device.isIOS ? Device.insetBottom + 44 : 58
  } as ViewStyle,
})
