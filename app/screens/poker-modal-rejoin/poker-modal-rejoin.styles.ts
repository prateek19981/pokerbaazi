import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: Device.verticalScale(15),
    marginBottom: Device.insetBottom,
    zIndex: 10,
    alignSelf: 'center',
    display: 'none'
  },

  ButtonContainer: {
    alignItems: 'center',
  },

  Button: {
    width: 170,
    height: 40,
  },

  AddOnButton: {
    backgroundColor: colors.palette.green4E,
    height: 35,
    width: 115,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  } as ViewStyle,

  AddOnButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center',
    includeFontPadding: false
  } as TextStyle,
})
