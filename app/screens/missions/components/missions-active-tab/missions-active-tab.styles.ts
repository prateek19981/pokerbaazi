import { StyleSheet, ViewStyle, TextStyle } from 'react-native'
import { fonts, colors } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ErrorDetail: {
    fontSize: 18,
    color: colors.palette.black212,
    fontFamily: fonts.medium
  } as TextStyle,

  ErrorContainer: {
    marginTop: 60
  } as ViewStyle,

  PaddingBottom: {
    paddingBottom: Device.windowHeight * 0.1,
  } as ViewStyle,

  ButtonStyle: {
    paddingVertical: 12,
    backgroundColor: colors.palette.blue04,
    width: '70%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ButtonTextStyle: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 24
  } as TextStyle
})
