import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ErrorDetail: {
    fontSize: 15,
    fontFamily: fonts.regular,
    color: colors.genericErrorComponentInfoColor,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 16,
    justifyContent: 'center',
  } as TextStyle,

  ErrorTitle: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.genericErrorComponentTitleColor,
    paddingHorizontal: 20,
    lineHeight: 20,
    marginTop: 6,
    textAlign: 'center',
  } as TextStyle,

  ButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
  } as TextStyle,

  ButtonContainer: {
    marginTop: 20,
    paddingVertical: 14,
    paddingHorizontal: 20,
    backgroundColor: colors.palette.green4E,
    borderRadius: 5,
  } as ViewStyle,

  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  } as ViewStyle,

  CustomLottieView: {
    height: 180,
    width: 180,
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 6,
  },

  ErrorInfo: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.genericErrorComponentInfoColor,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 6,
    justifyContent: 'center',
  }
})
