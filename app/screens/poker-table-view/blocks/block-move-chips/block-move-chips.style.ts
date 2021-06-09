import { StyleSheet, Platform, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device, toRound } from '@utils'
import { Z_INDEX_BLOCKS } from '../../poker-table-view.config'

const totalPotTextWidth = 150

export const chipHeight = toRound(18 * Device.tableScale, 2)
export const imageSize = toRound(16 * Device.tableScale, 2)
export const chipWidth = toRound(70 * Device.tableScale, 2)
export const textWidth = chipWidth - imageSize
const zIndex = Z_INDEX_BLOCKS.MOVE_CHIPS

export const styles = StyleSheet.create({
  TextTotalPot: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 12 * Device.tableScale,
    lineHeight: 19 * Device.tableScale,
    color: colors.palette.white,
    position: 'absolute',
    left: (Device.tableWidth / 4) * Device.tableScale,
    right: (Device.tableWidth / 4) * Device.tableScale,
    top: (Device.tableHeight / 2 - 107 * Device.tableScale),
    height: 24 * Device.tableScale,
    padding: 0,
  } as TextStyle,

  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - chipWidth / 2,
    top: Device.tableHeight / 2 - chipHeight / 2,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: chipHeight / 2,
    height: chipHeight,
    width: chipWidth,
    alignItems: 'center',
    zIndex,
  } as ViewStyle,

  PotChipContainer: {
    position: 'absolute',
    left: Device.tableWidth / 2 - chipWidth / 2,
    top: Device.tableHeight / 2 - chipHeight / 2,
  },

  ChipContainer: {
    borderRadius: chipHeight / 2,
    backgroundColor: colors.palette.black25,
    height: chipHeight,
  },
  TextContainer: {
    paddingLeft: imageSize,
  },
  PotContainer: {
    position: 'absolute',
    borderRadius: chipHeight / 2,
    backgroundColor: colors.palette.black25,
    height: chipHeight,
    width: chipWidth,
    paddingStart: imageSize,
    justifyContent: 'center'
  },
  OverlapPotContainer: {
    position: 'absolute',
    borderRadius: chipHeight / 2,
    backgroundColor: colors.palette.black,
    height: chipHeight,
    width: chipWidth,
    paddingStart: imageSize,
    justifyContent: 'center'
  },
  Background: {
    position: 'absolute',
    width: chipWidth,
  },
  Text: {
    paddingRight: chipHeight / 4,
    textAlign: 'center',
    paddingVertical: 0,
    color: colors.palette.white,
    fontSize: 12 * Device.tableScale,
    width: textWidth,
  },
  Image: {
    width: imageSize,
    height: imageSize,
  },
  WinContainer: {
    position: 'absolute',
    left: Device.tableWidth / 2 - imageSize / 2,
    top: Device.tableHeight / 2 - imageSize / 2,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: imageSize / 2,
    width: imageSize,
    height: imageSize,
    zIndex: 5.1,
    alignItems: 'center'
  }
})
