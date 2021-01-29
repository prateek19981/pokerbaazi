import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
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
})
