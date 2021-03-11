import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '../../utils/device'

export const styles = StyleSheet.create({
  ErrorDetail: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.grey97,
    textAlign: 'center',
    paddingHorizontal: 20,
    marginTop: 6,
    justifyContent: 'center',
  } as TextStyle,

  ErrorTitle: {
    fontSize: 20,
    fontFamily: fonts.medium,
    color: colors.palette.grey61,
    lineHeight: 50,
    marginTop: 6,
  } as TextStyle,

  ButtonText: {
    color: colors.palette.grey61,
    // textDecorationLine: 'underline',
  } as TextStyle,

  ButtonContainer: {
    marginTop: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: colors.palette.grey61,
    borderRadius: 5,
  } as ViewStyle,

  Container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LottieView: {
    height: 200,
    width: Device.screenWidth - 36 * 2,
    alignItems: 'center',
    alignSelf: 'center',
    marginVertical: 6,
  }
})
