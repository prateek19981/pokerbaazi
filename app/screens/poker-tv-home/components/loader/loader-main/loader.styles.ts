import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'

export const WIDTH_SCALE = Device.windowWidth / 360

export const SHIMMER_COLORS = [palette.black2A2A, palette.black1718, palette.black2A2A]

export const styles = StyleSheet.create({
  ShimmerPlaceholderContainer: {
    backgroundColor: palette.black0F,
    alignItems: 'center'
  } as ViewStyle,

  ShimmerPlaceholderFullBanner: {
    height: 278 * WIDTH_SCALE,
    width: Device.screenWidth,
    borderRadius: 16
  } as ViewStyle,

  MarginBottom24: {
    marginBottom: 24
  } as ViewStyle,

  MarginBottom16: {
    marginBottom: 16
  } as ViewStyle,

  ShimmerContainer: {
    alignSelf: 'flex-start',
    width: Device.screenWidth,
    paddingHorizontal: 16
  } as ViewStyle,

  ShimmerTitleHalf: {
    height: 24 * WIDTH_SCALE,
    width: 158 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerTitle: {
    height: 32 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 4
  } as ViewStyle,

  ShimmerBlocks: {
    height: 104 * WIDTH_SCALE,
    width: 158 * WIDTH_SCALE,
    borderRadius: 12
  } as ViewStyle,

  ShimmerGrid: {
    width: Device.windowWidth,
    flexDirection: 'row',
    rowGap: 12,
    columnGap: 12,
    flexWrap: 'wrap',
    paddingHorizontal: 16
  } as ViewStyle,

  ShimmerFooterBanner: {
    height: 116 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 16
  } as ViewStyle
})
