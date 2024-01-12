import { Platform, StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Title: {
    fontSize: 16 * Device.tableScale,
    color: colors.palette.greyDAE,
  },
  SubTitle: {
    fontSize: 34 * Device.tableScale,
    fontFamily: fonts.bold,
    color: colors.palette.grey577,
    lineHeight: 38 * Device.tableScale
  },
})
