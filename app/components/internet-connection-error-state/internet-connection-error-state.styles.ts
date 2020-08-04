import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../theme'

export const internetConnectionErrorStateStyles = StyleSheet.create({
  ErrorDetail: {
    fontSize: 14,
    fontFamily: 'FiraSans-Regular',
    color: colors.palette.grey97,
  } as TextStyle,

  ErrorTitle: {
    fontSize: 20,
    fontFamily: 'FiraSans-Medium',
    color: colors.palette.grey61,
    lineHeight: 80,
  } as TextStyle,

  NoConnectionImage: {
    resizeMode: 'contain',
    width: 375,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  TryAgain: {
    color: colors.palette.grey61,
    textDecorationLine: 'underline',
  } as TextStyle,

  Wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
})
