import { colors, fonts } from '@theme'
import { StyleSheet } from 'react-native'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: 90 * Device.tableScale,
    right: 90 * Device.tableScale,
    bottom: Device.verticalScale(10),
  },
  ButtonContainer: {
    alignItems: 'center',
    marginHorizontal: 5 * Device.tableScale,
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
