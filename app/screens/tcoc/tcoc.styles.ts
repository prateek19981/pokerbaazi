import { colors } from '@theme'
import { Device } from '@utils'
import { StyleSheet, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00
  } as ViewStyle,

  ContentContainer: {
    flexGrow: 1,
    paddingBottom: 5
  } as ViewStyle,

  ContentContainerWithButton: {
    flexGrow: 1,
    paddingBottom: Device.isIOS ? 75 : 60
  } as ViewStyle,

  NPSBanner: {
    height: Device.screenWidth / 1.29
  } as ViewStyle,

  BannerImageContainer: {
    paddingHorizontal: 16,
    marginBottom: 24
  },

  BannerImage: {
    height: 110 * WIDTH_SCALE,
    width: '100%',
    borderRadius: 16
  },

  CarouselContainer: {
    height: 186
  } as ViewStyle,

  SpacePaginationContainer: {
    bottom: 0
  } as ViewStyle,

  ScrollableHeaderStyle: {
    backgroundColor: colors.palette.black00,
    width: '100%'
  } as ViewStyle,

  Seperator24: {
    marginBottom: 24
  } as ViewStyle

})
