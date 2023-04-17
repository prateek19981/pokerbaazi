import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Timer: {
    color: colors.palette.black00,
  } as TextStyle,

  UpdateNudgeContainer: {
    paddingRight: 10,
    backgroundColor: isDark ? colors.palette.blackT85 : colors.palette.white,
    width: Device.screenWidth,
  } as ViewStyle,

  CustomHorizontalStyle: {
    bottom: Device.isIOS ? Device.insetBottom + 44 : 58
  },
})
