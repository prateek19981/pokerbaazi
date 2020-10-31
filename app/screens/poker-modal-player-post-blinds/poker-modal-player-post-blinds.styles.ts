import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    bottom: Device.verticalScale(10),
    zIndex: 10,
    display: 'none',
    alignSelf: 'center'
  },
  ButtonContainer: {
    alignItems: 'center',
  },
  Button: {
    width: 150 * Device.tableScale,
  }
})
