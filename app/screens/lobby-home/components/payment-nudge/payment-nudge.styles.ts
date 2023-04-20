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

  CancelButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67,
  } as ViewStyle,

  CancelButtonText: {
    color: colors.palette.blue67,
  } as TextStyle,
})
