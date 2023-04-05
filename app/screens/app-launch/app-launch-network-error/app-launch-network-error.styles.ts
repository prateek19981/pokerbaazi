import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.inverseWhiteBlackColor,
    justifyContent: 'center',
    alignContent: 'center',
    alignItems: 'center'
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

  RetryText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

})
