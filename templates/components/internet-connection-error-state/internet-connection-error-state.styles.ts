import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors } from '../../../app/theme'

export const internetConnectionErrorStateStyles = StyleSheet.create({
  ErrorDetail: {
    fontSize: 14,
    color: colors.palette.grey_97,
  } as TextStyle,

  ErrorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: colors.palette.grey_61,
    lineHeight: 80,
  } as TextStyle,

  NoConnectionImage: {
    resizeMode: 'contain',
    width: 375,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  TryAgain: {
    color: colors.palette.grey_61,
    textDecorationLine: 'underline',
  } as TextStyle,

  Wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
})
