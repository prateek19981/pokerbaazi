import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

const MAIN_BANNER_WIDTH_ASPECT_RATIO = 375 / 470
const MAIN_BANNER_WIDTH = Device.screenWidth
const MAIN_BANNER_HEIGHT = MAIN_BANNER_WIDTH / MAIN_BANNER_WIDTH_ASPECT_RATIO

const SECONDARY_BANNER_WIDTH_ASPECT_RATIO = 375 / 470
const SECONDARY_BANNER_MARGIN_HORIZONTAL = 35
const SECONDARY_BANNER_WIDTH = Device.screenWidth - SECONDARY_BANNER_MARGIN_HORIZONTAL
const SECONDARY_BANNER_HEIGHT = SECONDARY_BANNER_WIDTH / SECONDARY_BANNER_WIDTH_ASPECT_RATIO

export const styles = StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.blue92A,
  } as ViewStyle,

  ScreenHeader: {
    backgroundColor: colors.palette.transparent,
    opacity: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 1000,
  } as ViewStyle,

  MainBanner: {
    resizeMode: 'contain',
    height: MAIN_BANNER_HEIGHT,
    width: MAIN_BANNER_WIDTH,
  } as ImageStyle,

  SecondaryBanner: {
    resizeMode: 'contain',
    marginHorizontal: SECONDARY_BANNER_MARGIN_HORIZONTAL,
    height: SECONDARY_BANNER_HEIGHT,
    width: SECONDARY_BANNER_WIDTH,
  } as ImageStyle,

})
