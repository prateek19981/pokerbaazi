import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  CarousalContainer: {
    position: 'absolute',
    bottom: Device.isIOS ? Device.insetBottom + 44 : 58,
    height: 56,
    backgroundColor: isDark ? colors.palette.blackT90 : colors.palette.whiteT90,
    borderBottomWidth: 0.5
  } as ViewStyle,

  PaginationDots: {
    position: 'absolute',
    top: 5,
    right: 0,
    left: 0
  } as ViewStyle,

  Timer: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  UpdateNudgeContainer: {
    width: Device.screenWidth,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  CancelButton: {
    backgroundColor: colors.palette.white,
    borderWidth: 2,
    borderColor: colors.palette.blue67,
  } as ViewStyle,

  CancelButtonText: {
    color: colors.palette.blue67,
  } as TextStyle,

  LottieView: {
    height: 50,
    width: 50,
    marginRight: 4
  } as ViewStyle,

})
