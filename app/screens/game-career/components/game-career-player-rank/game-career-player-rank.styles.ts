import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.green
  } as ViewStyle,

  SearchBoxContainer: {
    backgroundColor: colors.palette.blue04
  } as ViewStyle,

  SearchBox: {
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 16
  } as ViewStyle,

  ListContentContainer: {
    flexGrow: 1,
    paddingTop: 10
  } as ViewStyle,

  LoaderContainer: StyleSheet.absoluteFill as ViewStyle,

  ListContainer: {
    flex: 1,
    paddingBottom: 40
  } as ViewStyle,

  SearchBoxStyle: {
    borderLeftWidth: 0
  } as ViewStyle,

  InputTextStyle: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 20
  } as TextStyle,

  SearchInputContainer: {
    justifyContent: 'center',
    borderColor: colors.palette.blueW8,
    backgroundColor: colors.palette.blueW8
  } as ViewStyle,

  ActivityIndicator: {
    marginVertical: 20
  } as ViewStyle,

  ErrorDetail: {
    fontSize: 18,
    fontFamily: fonts.regular,
    fontWeight: '600',
    color: colors.palette.blue04
  } as TextStyle,

  ErrorInfo: {
    fontSize: 14,
    fontFamily: fonts.regular,
    fontWeight: '400',
    color: colors.palette.black212
  } as TextStyle
})
