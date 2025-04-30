import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'
import { VIDEO_ASPECT_RATIO } from '@constants'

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

  MarginBottom18: {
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

  Line: {
    height: 1,
    width: Device.windowWidth,
    backgroundColor: palette.black2A2A
  } as ViewStyle,

  DetailBlock: {
    paddingHorizontal: 16,
    width: Device.windowWidth
  } as ViewStyle,

  TitleBlock: {
    alignSelf: 'flex-start',
    height: 16,
    width: 200,
    borderRadius: 4,
    marginBottom: 8
  } as ViewStyle,

  DescriptionBlock1: {
    alignSelf: 'flex-start',
    height: 12,
    marginBottom: 4,
    borderRadius: 4,
    width: '100%'
  } as ViewStyle,

  DescriptionBlock2: {
    alignSelf: 'flex-start',
    marginBottom: 4,
    borderRadius: 4,
    height: 12,
    width: '100%'
  } as ViewStyle,

  DescriptionBlock3: {
    alignSelf: 'flex-start',
    marginBottom: 16,
    borderRadius: 4,
    height: 12,
    width: 142
  } as ViewStyle,

  TagBlockContainer: {
    flexDirection: 'row',
    gap: 8
  } as ViewStyle,

  TagBlock1: {
    alignSelf: 'flex-start',
    height: 24,
    marginBottom: 16,
    borderRadius: 100,
    flex: 1
  } as ViewStyle,

  TagBlock2: {
    alignSelf: 'flex-start',
    height: 24,
    borderRadius: 100,
    width: 72
  } as ViewStyle,

  TitleBlock2: {
    alignSelf: 'flex-start',
    height: 16,
    width: 84,
    borderRadius: 4,
    marginLeft: 16
  } as ViewStyle,

  VideoBlock: {
    height: Device.windowWidth * VIDEO_ASPECT_RATIO,
    width: Device.windowWidth
  } as ViewStyle
})
