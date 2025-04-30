import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const WIDTH = Device.screenWidth
export const HEIGHT = Device.screenHeight
export const HEIGHT_SCALE  = Device.windowHeight / 800
export const WIDTH_SCALE = Device.windowWidth / 360

const CARD_WIDTH = 224 * WIDTH_SCALE
const IMAGE_HEIGHT = 126 * WIDTH_SCALE
export const CARD_HEIGHT = 184 * WIDTH_SCALE
export const PAGINATION_HEIGHT = 34 * WIDTH_SCALE

export const styles = StyleSheet.create({
  MediaBackgroundContainer: {
    width: Device.screenWidth,
    marginBottom: 24,
    height: 'auto'
  } as ImageStyle,
  MediaContainerWithoutBackground: {
    width: Device.screenWidth,
    marginBottom: 24,
    height: 'auto'
  } as ImageStyle,

  HeaderContainer: {
    padding: 16,
    paddingBottom: 0,
    justifyContent: 'center'
  } as ViewStyle,

  Header: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Title: {
    fontSize: 16,
    lineHeight: 24,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2
  } as TextStyle,

  HeaderArrow: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: 24,
    height: 24,
    right: 0,
    borderRadius: 24,
    backgroundColor: colors.palette.white008
  } as ViewStyle,

  PaginationActiveDot: {
    backgroundColor: colors.palette.white,
    height: 6,
    width: 6,
    borderRadius: 6,
    marginHorizontal: 2
  } as ViewStyle,

  PaginationInActiveDot: {
    backgroundColor: colors.palette.grey16,
    height: 6,
    width: 6,
    borderRadius: 6,
    marginHorizontal: 2
  } as ViewStyle,

  PaginationContainer: {
    position: 'absolute',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: 0,
    height: 34,
    left: 0,
    right: 0
  } as ViewStyle,

  CardContainer: {
    alignSelf: 'center',
    width: CARD_WIDTH,
    height: CARD_HEIGHT,
    marginTop: 16,
    borderRadius: 12
  } as ViewStyle,

  VideoBGImageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    height: IMAGE_HEIGHT,
    justifyContent: 'flex-end',
    borderWidth: 0.5,
    borderColor: colors.palette.white008

  } as ImageStyle,

  BigPlayVideoIcon: {
    width: 24,
    height: 24,
    marginLeft: 8,
    marginBottom: 8
  } as ImageStyle,

  VideoDetailsContainer: {
    paddingTop: 8,
    justifyContent: 'center',
    alignItems: 'flex-start'
  } as ViewStyle,

  VideoDurationContainer: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    height: 16,
    borderRadius: 4
  } as ViewStyle,

  VideoDuration: {
    color: colors.palette.greyA6A,
    fontSize: 10,
    fontFamily: fonts.regular
  } as TextStyle,

  VideoTitle: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2,
    lineHeight: 16,
    marginBottom: 2
  } as TextStyle

})
