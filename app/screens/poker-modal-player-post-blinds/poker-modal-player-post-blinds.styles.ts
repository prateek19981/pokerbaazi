import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: Device.screenWidth,
    bottom: Device.verticalScale(10),
    zIndex: 6,
  },
  ButtonContainer: {
    alignItems: 'center',
  },
  Button: {
    width: 150 * Device.tableScale,
  }
})
