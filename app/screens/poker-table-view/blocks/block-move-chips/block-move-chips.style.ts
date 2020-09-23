import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const totalPotTextWidth = 150

const imageMarginLeft = 2

export const chipHeight = 20 * Device.tableScale
const imageSize = 16 * Device.tableScale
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
    top: Device.tableHeight / 2 - 110,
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
  ChipInd: {
    marginTop: 2,
    marginLeft: 2,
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
})
