import { StyleSheet, ViewStyle } from 'react-native'
import { colors, cardAspectRatio } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    overflow: 'hidden',
    width: 40 * Device.tableScale,
    borderWidth: 1 * Device.tableScale,
    borderRadius: 5 * Device.tableScale,
    borderColor: colors.palette.white,
    aspectRatio: cardAspectRatio,
    backgroundColor: colors.palette.white,
  } as ViewStyle,
})
