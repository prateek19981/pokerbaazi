import { StyleSheet } from 'react-native'
import { colors } from '@theme'
import { Device } from '@utils'

const scale = 1

const height = 20 * scale
const imageWidth = 16 * scale
export const chipWidth = 64 * scale
export const textWidth = chipWidth - imageWidth

export const styles = StyleSheet.create({
  Container: {
    position: 'absolute',
    left: Device.windowWidth / 2 - (64 / 2) * scale,
    top: Device.windowHeight / 2 - (16 + 50) * scale,
    flexDirection: 'row',
  },
  ChipContainer: {
    backgroundColor: colors.palette.black25,
    borderRadius: height / 2,
    height,
  },
  Background: {
    position: 'absolute',
    width: chipWidth,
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
    marginTop: 2,
    marginLeft: 2,
    width: imageWidth,
    height: imageWidth,
  },
})
