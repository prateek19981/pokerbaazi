import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { palette } from '../../theme/palette'

export const internetConnectionErrorStateStyles = StyleSheet.create({
  ErrorDetail: {
    fontSize: 14,
    color: palette.grey_97,
  } as TextStyle,

  ErrorTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: palette.grey_61,
    lineHeight: 80,
  } as TextStyle,

  NoConnectionImage: {
    resizeMode: 'contain',
    width: 375,
    justifyContent: 'center',
    alignItems: 'center',
  } as ImageStyle,

  TryAgain: {
    color: palette.grey_61,
    textDecorationLine: 'underline',
  } as TextStyle,

  Wrapper: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
})
