import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'
import { HEADER_HEIGHT } from '@constants'

export const WIDTH_SCALE = Device.windowWidth / 360
export const SHIMMER_COLORS = [palette.black2A2A, palette.black1718, palette.black2A2A]

export const styles = StyleSheet.create({
  ShimmerPlaceholderContainer: {
    backgroundColor: palette.black00,
    alignItems: 'center',
    paddingTop: HEADER_HEIGHT - 40
  } as ViewStyle,

  ShortBlock: {
    height: 556 * WIDTH_SCALE,
    width: Device.windowWidth
  } as ViewStyle,

  ShimmerPlaceholderContainer2: {
    flexDirection: 'row',
    width: Device.windowWidth,
    borderRadius: 4,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 16
  } as ViewStyle,

  ShimmerPlaceholderContainer3: {
    flexDirection: 'row',
    width: Device.windowWidth,
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: 16,
    borderRadius: 4
  } as ViewStyle,

  TitleBlock1: {
    height: 20 * WIDTH_SCALE,
    width: 196 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  IconBlock1: {
    height: 24 * WIDTH_SCALE,
    width: 24 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerPlaceholderContainer4: {
    flexDirection: 'row',
    width: Device.windowWidth,
    paddingHorizontal: 16,
    marginTop: 8,
    gap: 12
  } as ViewStyle,

  TitleBlock2: {
    height: 24 * WIDTH_SCALE,
    width: 192 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  TagBlock1: {
    width: 100 * WIDTH_SCALE,
    height: 20 * WIDTH_SCALE,
    borderRadius: 20 * WIDTH_SCALE
  } as ViewStyle,

  TagBlock2: {
    alignSelf: 'flex-start',
    height: 20 * WIDTH_SCALE,
    width: 50 * WIDTH_SCALE,
    borderRadius: 20
  } as ViewStyle,

  Flex1: {
    flex: 1
  } as ViewStyle
})
