import { colors } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'relative',
    display: 'none',
    bottom: Device.verticalScale(0),
    marginBottom: Device.insetBottom,
    zIndex: 5,
    alignSelf: 'center',
  } as ViewStyle,

  // ButtonContainer: {
  //   position: 'relative',
  //   display: 'none',
  //   bottom: Device.verticalScale(0),
  //   marginBottom: Device.insetBottom,
  //   zIndex: 5,
  //   alignItems: 'center',
  // },

  Button: {
    width: 170,
    height: 25
  } as ViewStyle,

  WaitingListText: {
    color: colors.palette.white,
    marginTop: 2,
    height: 35,
    textAlign: 'center'
  } as TextStyle
})
