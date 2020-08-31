import { ImageStyle, StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const scale = 1

export const styles = StyleSheet.create({
  CardDealingAvatar: {
    position: 'absolute',
    backgroundColor: colors.palette.redAE,
    borderColor: colors.palette.white,
    borderRadius: 2 * Device.tableScale,
    borderWidth: Device.tableScale,
    height: 20 * Device.tableScale,
    width: 14 * Device.tableScale,
  } as ImageStyle
})
