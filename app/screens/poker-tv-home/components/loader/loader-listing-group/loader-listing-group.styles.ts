import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'

export const WIDTH_SCALE = Device.windowWidth / 360
export const SHIMMER_COLORS = [palette.black2A2A, palette.black1718, palette.black2A2A]

export const styles = StyleSheet.create({
  Header: {
    position: 'absolute',
    zIndex: 20,
    top: 0,
    backgroundColor: palette.transparent
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    backgroundColor: palette.black0F,
    alignItems: 'center'
  } as ViewStyle,

  ShimmerPlaceholderFullBanner: {
    height: 278 * WIDTH_SCALE,
    width: Device.screenWidth,
    borderRadius: 16
  } as ViewStyle,

  MarginBottom22: {
    marginBottom: 22
  } as ViewStyle,

  MarginBottom28: {
    marginBottom: 28
  } as ViewStyle,

  MarginBottom24: {
    marginBottom: 24
  } as ViewStyle,

  MarginBottom8: {
    marginBottom: 8
  } as ViewStyle,

  MarginBottom4: {
    marginBottom: 4
  } as ViewStyle,

  MarginBottom16: {
    marginBottom: 16
  } as ViewStyle,

  ShimmerContainer: {
    alignSelf: 'flex-start',
    width: Device.screenWidth,
    paddingHorizontal: 16 * WIDTH_SCALE
  } as ViewStyle,

  ShimmerContainerRowBetween: {
    alignSelf: 'flex-start',
    width: Device.screenWidth,
    paddingHorizontal: 16 * WIDTH_SCALE,
    justifyContent: 'space-between',
    flexDirection: 'row'
  } as ViewStyle,

  ShimmerRow: {
    flexDirection: 'row'
  } as ViewStyle,

  Gap8: {
    gap: 8
  } as ViewStyle,

  Gap4: {
    gap: 4
  } as ViewStyle,

  Gap16: {
    gap: 16
  } as ViewStyle,

  ShimmerTitleBlock1: {
    height: 28 * WIDTH_SCALE,
    width: 210 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerTitleBlock2: {
    height: 16 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerTitleBlock3: {
    height: 12 * WIDTH_SCALE,
    width: 176 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerTitleBlock4: {
    height: 24 * WIDTH_SCALE,
    width: 76 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,

  ShimmerTitleBlock5: {
    height: 34 * WIDTH_SCALE,
    width: 360 * WIDTH_SCALE
  } as ViewStyle,

  ShimmerTitleBlock6: {
    height: 32 * WIDTH_SCALE,
    width: 120 * WIDTH_SCALE,
    borderRadius: 8
  } as ViewStyle,

  ShimmerTitleBlock7: {
    height: 276 * WIDTH_SCALE,
    width: 156 * WIDTH_SCALE,
    borderRadius: 12
  } as ViewStyle,

  ShimmerTitleBlock8: {
    height: 24 * WIDTH_SCALE,
    width: 24 * WIDTH_SCALE,
    borderRadius: 8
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
    rowGap: 16,
    columnGap: 16,
    flexWrap: 'wrap',
    paddingHorizontal: 16
  } as ViewStyle,

  ShimmerFooterBanner: {
    height: 116 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 16
  } as ViewStyle
})
