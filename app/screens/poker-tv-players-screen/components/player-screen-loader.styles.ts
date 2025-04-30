import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'

export const WIDTH = Device.windowWidth
export const WIDTH_SCALE = Device.windowWidth / 360
export const SHIMMER_COLORS = [palette.black222, palette.black51, palette.black222]

export const styles = StyleSheet.create({
  ContainerStyle: {
    width: '100%'
  } as ViewStyle,

  SearchBarContainer: {
    height: 40 * WIDTH_SCALE,
    marginBottom: 40,
    paddingHorizontal: 16,
    borderRadius: 8
  } as ViewStyle,

  SearchContainer: {
    height: '100%',
    width: WIDTH - 32,
    borderRadius: 8,
    alignSelf: 'center'
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    backgroundColor: palette.black0F,
    flex: 1,
    paddingHorizontal: 16
  } as ViewStyle,

  LoaderContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 16 * WIDTH_SCALE,
    rowGap: 26 * WIDTH_SCALE
  } as ViewStyle,

  ItemContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ImageContainer: {
    borderRadius: 40,
    width: 70 * WIDTH_SCALE,
    height: 70 * WIDTH_SCALE,
    borderWidth: 0.5,
    marginBottom: 4,
    overflow: 'hidden'
  } as ViewStyle,

  NameHolder: {
    alignItems: 'center'
  } as ViewStyle,

  NameContainerBig: {
    width: 52 * WIDTH_SCALE,
    height: 8 * WIDTH_SCALE,
    borderRadius: 2,
    marginBottom: 4
  } as ViewStyle,

  NameContainerSmall: {
    width: 36 * WIDTH_SCALE,
    height: 8 * WIDTH_SCALE,
    borderRadius: 2
  } as ViewStyle
})
