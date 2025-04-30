import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'

export const WIDTH = Device.screenWidth
export const WIDTH_SCALE = Device.windowWidth / 360

export const SHIMMER_COLORS = [palette.black222, palette.black51, palette.black222]

export const styles = StyleSheet.create({
  ContainerStyle: { width: '100%' }
})

export const resultListingLoaderStyles = StyleSheet.create({
  ShimmerPlaceholderContainer: {
    backgroundColor: palette.black0F,
    alignItems: 'center'
  } as ViewStyle,
  RowContainer: {
    flexDirection: 'row',
    width: WIDTH,
    paddingHorizontal: 16
  } as ViewStyle,
  ShimmerBlock1: {
    width: 96 * WIDTH_SCALE,
    height: 54 * WIDTH_SCALE,
    borderRadius: 8,
    marginRight: 12
  } as ViewStyle,
  ShimmerBlock2: {
    width: 220 * WIDTH_SCALE,
    height: 16 * WIDTH_SCALE,
    marginTop: 9,
    borderRadius: 4
  } as ViewStyle,
  ShimmerBlock3: {
    width: 90 * WIDTH_SCALE,
    height: 12 * WIDTH_SCALE,
    borderRadius: 4
  } as ViewStyle,
  BlocksContainer: {
    flexDirection: 'column'
  } as ViewStyle,
  ShimmerLine: {
    height: 1 * WIDTH_SCALE,
    width: 328 * WIDTH_SCALE
  } as ViewStyle,
  MarginBottom8: {
    marginBottom: 8
  } as ViewStyle,
  MarginBottom24: {
    marginBottom: 24
  } as ViewStyle,
  MarginBottom16: {
    marginBottom: 16
  } as ViewStyle,
  MarginBottom12: {
    marginBottom: 12
  } as ViewStyle
})