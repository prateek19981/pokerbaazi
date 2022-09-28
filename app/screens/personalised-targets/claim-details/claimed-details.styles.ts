import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: isDark ? colors.palette.black : colors.headerColor,
  } as ViewStyle,
  InnerContainer: {
    margin: 40,
    marginTop: 20,
    marginHorizontal: 34,
    flex: 1
  } as ViewStyle,
  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,
  ErrorDetail: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 6,
    justifyContent: 'center',
  } as TextStyle,
  LottieView: {
    height: 250,
    width: 250,
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 6,
  },
  ErrorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  } as ViewStyle,
  ErrorInfo: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.genericErrorComponentInfoColor,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 6,
    justifyContent: 'center',
  }
})
