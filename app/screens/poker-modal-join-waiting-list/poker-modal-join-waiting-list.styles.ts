import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    width: Device.screenWidth,
    bottom: Device.verticalScale(10) - 5,
  },
  ButtonContainer: {
    alignItems: 'center',
  },
  Button: {
    width: 170 * Device.tableScale,
    height: 40 * Device.tableScale
  },
  WaitingListText: {
    color: colors.palette.white,
    marginTop: 2,
  }
})
