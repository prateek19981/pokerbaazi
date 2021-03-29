import { colors } from '@theme'
import { StyleSheet, ViewStyle, ImageStyle } from 'react-native'
import { Device } from '@utils'

const BANNER_ASPECT_RATIO = 680 / 1000
const BANNER_WIDTH = Device.screenWidth
const BANNER_HEIGHT = BANNER_WIDTH / BANNER_ASPECT_RATIO

export const styles = StyleSheet.create({
  Modal: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  Container: {
    justifyContent: 'space-around',
    backgroundColor: colors.palette.black00,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
  } as ViewStyle,

  BannerImage: {
    width: BANNER_WIDTH,
    height: BANNER_HEIGHT,
    borderRadius: 35,
    borderBottomLeftRadius: 0,
  } as ImageStyle,
})
