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

  ShimmerPlaceholderContainer2: {
    flexDirection: 'row',
    gap: 12,
    paddingLeft: 16,
    alignSelf: 'flex-start'
  } as ViewStyle,

  ShimmerBlock1: {
    height: 126 * WIDTH_SCALE,
    width: 224 * WIDTH_SCALE,
    borderRadius: 12
  } as ViewStyle,

  ShimmerBlock2: {
    height: 16 * WIDTH_SCALE,
    width: 180 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerBlock3: {
    height: 12 * WIDTH_SCALE,
    width: 42 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerLine: {
    height: 1 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE
  } as ViewStyle,

  MarginBottom8: {
    marginBottom: 8
  } as ViewStyle,

  MarginBottom4: {
    marginBottom: 4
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
  } as ViewStyle
})
