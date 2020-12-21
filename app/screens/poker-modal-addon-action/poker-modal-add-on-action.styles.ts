import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  AddOnButton: {
    backgroundColor: colors.palette.green4E,
    height: 35,
    width: 115,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  AddOnButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    textAlign: 'center'
  } as TextStyle,

  AddOnButtonContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    // top: 0,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 11,
    display: 'flex',
    paddingBottom: Device.insetBottom + 16,
  } as ViewStyle,
})
