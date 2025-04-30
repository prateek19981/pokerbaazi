import { StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { palette } from '@theme'

export const WIDTH_SCALE = Device.windowWidth / 360

export const SHIMMER_COLORS = [palette.black222, palette.black51, palette.black222]

export const styles = StyleSheet.create({
  ContainerStyle: {
    width: '100%'
  } as ViewStyle,

  ShimmerPlaceholderContainer: {
    flex: 1,
    backgroundColor: palette.black0F,
    paddingHorizontal: 16,
    paddingTop: 24,
    alignItems: 'center'
  } as ViewStyle,

  ShimmerPlaceholderFullBanner: {
    height: 32 * WIDTH_SCALE,
    borderRadius: 6,
    marginBottom: 16,
    width: '100%'
  } as ViewStyle
})
