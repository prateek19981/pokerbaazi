import { StyleSheet, ViewStyle, ImageStyle } from 'react-native'
import { Device } from '@utils'
import { colors } from '@theme'

const BANNER_ASPECT_RATIO = 680 / 1000
const BANNER_WIDTH = Device.screenWidth
const BANNER_HEIGHT = BANNER_WIDTH / BANNER_ASPECT_RATIO
const BANNER_MINI_WIDTH = 150
const BANNER_MINI_HEIGHT = BANNER_MINI_WIDTH / BANNER_ASPECT_RATIO
export const CROSS_ICON_SIZE = 36
export const CROSS_ICON_MINI_SIZE = 20

export const styles = StyleSheet.create({
  ParentContainer: {
    justifyContent: 'center',
    borderRadius: 20,
    overflow: 'hidden',
  } as ViewStyle,

  ModalMini: {
    position: 'absolute',
    bottom: 90,
    right: 10,
    width: BANNER_MINI_WIDTH,
    height: BANNER_MINI_HEIGHT,
    overflow: 'hidden',
    borderRadius: 20,
  } as ViewStyle,

  Modal: {
    position: 'absolute',
    width: Device.screenWidth,
    height: Device.screenHeight,
    backgroundColor: colors.palette.transparent,
    overflow: 'hidden',
    borderRadius: 20,
  } as ViewStyle,

  Container: {
    width: BANNER_WIDTH,
    height: BANNER_HEIGHT,
    borderRadius: 20,
    overflow: 'hidden',
  } as ViewStyle,

  ContainerMini: {
    width: BANNER_MINI_WIDTH,
    height: BANNER_MINI_HEIGHT,
    borderRadius: 20,
    overflow: 'hidden',
  } as ViewStyle,

  BannerImage: {
    width: '100%',
    height: '100%',
    borderRadius: 20,
    resizeMode: 'contain',
    overflow: 'hidden',
  } as ImageStyle,

  CrossIconStyle: {
    position: 'absolute',
    width: CROSS_ICON_SIZE,
    height: CROSS_ICON_SIZE,
    top: 6,
    right: 6,
  },
  CrossIconStyleMini: {
    position: 'absolute',
    width: CROSS_ICON_MINI_SIZE,
    height: CROSS_ICON_MINI_SIZE,
    top: 4,
    right: 4,
  },
})
