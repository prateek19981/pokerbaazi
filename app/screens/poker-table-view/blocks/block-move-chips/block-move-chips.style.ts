import { StyleSheet } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const totalPotTextWidth = 150

const imageMarginLeft = 0

export const chipHeight = 18 * Device.tableScale
export const imageSize = 16 * Device.tableScale
export const chipWidth = 64 * Device.tableScale
export const textWidth = chipWidth - imageSize
const zIndex = 4.5

export const styles = StyleSheet.create({
  TextTotalPot: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 12 * Device.tableScale,
    lineHeight: 19 * Device.tableScale,
    color: colors.palette.white,
    position: 'absolute',
    // left: (Device.tableWidth / 4) * Device.tableScale,
    // right: (Device.tableWidth / 4) * Device.tableScale,
    // top: (Device.tableHeight / 2 - 122) * Device.tableScale,
    left: (Device.tableWidth / 4) * Device.tableScale,
    right: (Device.tableWidth / 4) * Device.tableScale,
    top: (Device.tableHeight / 2) - (100 * Device.tableScale),
  },
  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - chipWidth / 2,
    top: Device.tableHeight / 2 - chipHeight / 2,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: chipHeight / 2,
    height: chipHeight,
    alignItems: 'center',
    zIndex,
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
    borderRadius: chipHeight / 2,
    backgroundColor: colors.palette.black,
    height: chipHeight,
    width: chipWidth
  },
  Background: {
    position: 'absolute',
    width: chipWidth + imageMarginLeft,
  },
  Text: {
    paddingRight: chipHeight / 2,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 12 * Device.tableScale,
    lineHeight: 19 * Device.tableScale,
    width: textWidth,
  },
  Image: {
    width: imageSize,
    height: imageSize,
    marginLeft: imageMarginLeft,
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
