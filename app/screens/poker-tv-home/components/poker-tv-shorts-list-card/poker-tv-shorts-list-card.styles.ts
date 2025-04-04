import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts, palette } from '@theme'

export const WIDTH_SCALE = Device.windowWidth / 360
export const CARD_WIDTH = WIDTH_SCALE * 156
export const CARD_HEIGHT = WIDTH_SCALE * 330
export const CARD_THUMBNAIL_WIDTH = WIDTH_SCALE * 154
export const CARD_THUMBNAIL_HEIGHT = WIDTH_SCALE * 276

export const styles = StyleSheet.create({
  Container: {
    width: CARD_WIDTH,
    maxHeight: CARD_HEIGHT
  } as ViewStyle,

  Lottie: {
    width: 42 * WIDTH_SCALE,
    height: 20 * WIDTH_SCALE,
    position: 'absolute',
    top: 6 * WIDTH_SCALE,
    left: -6 * WIDTH_SCALE,
    zIndex: 10
  } as ImageStyle,
  HomeScreenContainer: {
    width: CARD_WIDTH,
    maxHeight: CARD_HEIGHT,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    borderWidth: 1,
    borderColor: colors.palette.white1F,
    backgroundColor: colors.palette.whiteT04
  } as ViewStyle,
  ImageCover: {
    width: CARD_THUMBNAIL_WIDTH,
    height: CARD_THUMBNAIL_HEIGHT,
    borderColor: palette.white14,
    borderWidth: 1,
    borderRadius: 12,
    justifyContent: 'flex-end',
    overflow: 'hidden'
  } as ImageStyle,
  PlayIcon: {
    height: 32,
    width: 32
  } as ImageStyle,
  TitleContainer: {
    justifyContent: 'flex-end',
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    minHeight: 64,
    marginBottom: -2,
    paddingVertical: 8,
    paddingHorizontal: 8
  } as ViewStyle,
  Title: {
    fontSize: 12,
    lineHeight: 15,
    marginTop: 8,
    marginBottom: 4,
    color: palette.greyF2,
    fontFamily: fonts.semibold
  } as TextStyle,
  TimeIconParent: {
  } as ViewStyle,
  TimeText: {
    fontSize: 10,
    lineHeight: 12,
    color: palette.greyA6A,
    fontFamily: fonts.regular
  } as TextStyle,
  TimeTextParent: {
    paddingHorizontal: 4,
    height: 16,
    backgroundColor: colors.palette.blueW8,
    justifyContent: 'center',
    alignSelf: 'flex-end',
    borderRadius: 4
  } as ViewStyle,
  BannerImageStyle: { borderRadius: 8 }
})
