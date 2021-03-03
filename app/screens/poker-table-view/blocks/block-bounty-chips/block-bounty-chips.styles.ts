import { StyleSheet, Platform, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const totalPotTextWidth = 150

const imageMarginLeft = 0

export const chipHeight = 18 * Device.tableScale
export const imageSize = 16 * Device.tableScale
export const chipWidth = 65 * Device.tableScale
export const textWidth = chipWidth - imageSize
const zIndex = 4.5

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - chipWidth / 2,
    top: Device.tableHeight / 2 - chipHeight / 2 - 38 * Device.tableScale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: chipWidth,
    zIndex,
  } as ViewStyle,

  Text: {
    paddingLeft: chipHeight / 2,
    textAlign: 'center',
    paddingVertical: 0,
    color: colors.palette.white,
    fontSize: 10 * Device.tableScale,
    width: textWidth,
    position: 'absolute',
    top: 1
  },
  Image: {
    width: 50,
    height: 14,
    marginLeft: imageMarginLeft,
  },

})
