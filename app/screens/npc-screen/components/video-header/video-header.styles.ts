import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'
import { HEADER_HEIGHT } from '@components'

const bannerHeight = (260 / 360) * Device.screenWidth
const carouselHeight = Math.min(bannerHeight, 194 + HEADER_HEIGHT)

export const styles = StyleSheet.create({
  VideoContainer: {
    height: carouselHeight,
    width: Device.screenWidth
  } as ViewStyle,

  VideoImage: {
    width: '100%',
    height: '100%',
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  } as ImageStyle,

  Video: {
    backgroundColor: colors.palette.black00,
  } as ViewStyle
})
