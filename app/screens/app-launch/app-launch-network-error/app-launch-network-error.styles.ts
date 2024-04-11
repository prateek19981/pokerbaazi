import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
    justifyContent: 'flex-end',
    alignContent: 'center',
    alignItems: 'center',
    paddingBottom: Device.insetBottom + 10,
  } as ViewStyle,

  ContentContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  NoInternetLottie: {
    height: 240,
    width: 240,
  },

  RetryContainer: {
    backgroundColor: colors.palette.green04,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 6,
    marginTop: 34,
    width: 200,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  NetworkText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

  RetryText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center'
  } as TextStyle,

})
