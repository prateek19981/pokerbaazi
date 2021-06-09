import { StyleSheet, Platform, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const totalPotTextWidth = 150

const imageMarginLeft = 0

export const chipHeight = 18 * Device.tableScale
export const imageSize = 12 * Device.tableScale
export const chipWidth = 50 * Device.tableScale
export const textWidth = chipWidth - imageSize
const zIndex = 4.5

export const styles = StyleSheet.create({

  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - chipWidth / 2,
    top: Device.tableHeight / 2 - chipHeight / 2 + 50 * Device.tableScale,
    flexDirection: 'row',
    alignItems: 'center',
    width: chipWidth,
    zIndex: Z_INDEX_BLOCKS.CHIPS_BOUNTY,
    overflow: 'hidden',
    borderTopRightRadius: chipHeight / 2,
    borderBottomRightRadius: chipHeight / 2,
  } as ViewStyle,

  Background: {
    backgroundColor: colors.palette.black50,
    height: chipHeight,
    position: 'absolute',
    width: chipWidth,
    left: 8
  } as ViewStyle,

  Text: {
    textAlign: 'center',
    paddingVertical: 0,
    paddingRight: 5,
    color: colors.palette.yellowC5,
    fontSize: 9 * Device.tableScale,
    width: textWidth,
  },
  Image: {
    width: imageSize,
    height: imageSize,
    marginLeft: imageMarginLeft,
  },

})
