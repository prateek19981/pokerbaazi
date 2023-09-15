import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  CarousalContainer: {
    position: 'absolute',
    bottom: Device.isIOS ? Device.insetBottom + 54 : 68,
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
    // backgroundColor: colors.palette.transparent,
    bottom: 0,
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
    height: 60,
    width: 60,
    marginRight: 4,
    transform: [{ scale: 0.8 }]
  } as ViewStyle,

})
