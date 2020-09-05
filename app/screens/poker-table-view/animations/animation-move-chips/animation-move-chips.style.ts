import { StyleSheet } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

const textWidth = 150
export const styles = StyleSheet.create({
  Text: {
    textAlign: 'center',
    fontSize: 12 * Device.tableScale,
    lineHeight: 19 * Device.tableScale,
    color: colors.palette.white,
    position: 'absolute',
    width: textWidth,
    left: Device.tableWidth / 2 - textWidth / 2,
    top: Device.tableHeight / 2 - 110,
  },
})
