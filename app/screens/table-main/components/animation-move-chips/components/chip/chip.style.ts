import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const scale = 1

const height = 20 * scale
const imageWidth = 16 * scale
export const chipWidth = 64 * scale
export const textWidth = chipWidth - imageWidth

const imageMarginLeft = 2

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: Device.windowWidth / 2 - (64 / 2) * scale,
    top: Device.windowHeight / 2 - (16 + 50) * scale,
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
    fontSize: 12 * scale,
    lineHeight: 19 * scale,
    width: textWidth,
  },
  Image: {
    width: imageWidth,
    height: imageWidth,
    marginLeft: imageMarginLeft,
  },
})
