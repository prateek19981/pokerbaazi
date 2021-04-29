import { StyleSheet, TextStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const containerHeight = 32 * Device.tableScale

export const styles = StyleSheet.create({

  HandStrengthInput: {
    color: colors.palette.whiteFF,
    fontFamily: fonts.regular,
    fontSize: 10 * Device.tableScale,
    lineHeight: 11 * Device.tableScale,
    height: containerHeight / 2,
    width: 85 * Device.tableScale,
    paddingVertical: 0,
    includeFontPadding: false,
    opacity: 0,
    position: 'absolute',
    bottom: 11,
    left: Device.tableWidth / 2 + 38 * Device.tableScale,
    marginLeft: 4 * Device.tableScale,
  } as TextStyle

})
