import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const scale = 1

const height = 20 * Device.tableScale
const imageSize = 16 * Device.tableScale
export const chipWidth = 64 * Device.tableScale
export const textWidth = chipWidth - imageSize

const imageMarginLeft = 2

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: Device.tableWidth / 2 - chipWidth / 2,
    top: Device.tableHeight / 2 - height / 2,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: height / 2,
    height,
    alignItems: 'center'
  },
  ChipContainer: {
    borderRadius: height / 2,
    backgroundColor: colors.palette.black25,
    height,
  },
  Background: {
    position: 'absolute',
    width: chipWidth + imageMarginLeft,
  },
  Text: {
    paddingRight: height / 2,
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
