import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  CarousalContainer: {
    position: 'absolute',
    bottom: Device.isIOS ? Device.insetBottom + 45 : 58,
  } as ViewStyle,

  PaginationDots: {
    position: 'absolute',
    bottom: 4,
    right: 0,
    left: 0
  } as ViewStyle,

  Timer: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  UpdateNudgeContainer: {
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
