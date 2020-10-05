import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const totalPotTextWidth = 150

const imageMarginLeft = 2

export const chipHeight = 20 * Device.tableScale
export const imageSize = 16 * Device.tableScale
export const chipWidth = 64 * Device.tableScale
export const textWidth = chipWidth - imageSize

export const styles = StyleSheet.create({
  TextTotalPot: {
    textAlign: 'center',
    fontSize: 12 * Device.tableScale,
    lineHeight: 19 * Device.tableScale,
    color: colors.palette.white,
    position: 'absolute',
    width: totalPotTextWidth,
    left: Device.tableWidth / 2 - totalPotTextWidth / 2,
    top: Device.tableHeight / 2 - 105,
  },
  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - chipWidth / 2,
    top: Device.tableHeight / 2 - chipHeight / 2,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: chipHeight / 2,
    height: chipHeight,
    alignItems: 'center'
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
    // marginTop: 2,
    // marginLeft: 2,
    alignItems: 'center'
  }
})
