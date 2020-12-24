import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({

  AddOnButtonContainer: {
    position: 'absolute',
    bottom: 0,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
    zIndex: 11,
    paddingBottom: Device.insetBottom + 16,
  } as ViewStyle,

  AddOnButton: {
    display: 'none',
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

})
