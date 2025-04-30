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

  ShimmerBlock1: {
    height: 88 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE,
    borderRadius: 16
  } as ViewStyle,

  ShimmerBlock2: {
    height: 162 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE,
    borderRadius: 16
  } as ViewStyle,

  ShimmerBlock3: {
    height: 16 * WIDTH_SCALE,
    width: 200 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerBlock4: {
    height: 16 * WIDTH_SCALE,
    width: 36 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerBlock5: {
    height: 12 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerBlock6: {
    height: 12 * WIDTH_SCALE,
    width: 250 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  Gap4: {
    gap: 4
  } as ViewStyle,

  ShimmerLine: {
    height: 1 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE
  } as ViewStyle,

  MarginBottom64: {
    marginBottom: 64
  } as ViewStyle,

  MarginBottom24: {
    marginBottom: 24
  } as ViewStyle,

  MarginBottom16: {
    marginBottom: 16
  } as ViewStyle,

  MarginBottom12: {
    marginBottom: 12
  } as ViewStyle,

  ShimmerContainer: {
    alignSelf: 'flex-start',
    width: Device.screenWidth,
    paddingHorizontal: 16 * WIDTH_SCALE
  } as ViewStyle,

  ShimmerContainerRow: {
    width: Device.screenWidth,
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: 16 * WIDTH_SCALE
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
  } as ViewStyle
})
