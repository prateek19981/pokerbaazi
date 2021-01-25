import { colors } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: Device.verticalScale(0),
    marginBottom: Device.insetBottom,
    zIndex: 5,
    alignSelf: 'center',
  },

  ButtonContainer: {
    alignItems: 'center',
  },

  Button: {
    width: 170,
    height: 25
  },

  WaitingListText: {
    color: colors.palette.white,
    marginTop: 2,
    height: 35
  }
})
