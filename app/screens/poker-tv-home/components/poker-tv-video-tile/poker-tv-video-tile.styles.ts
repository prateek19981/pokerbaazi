import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
const SCREEN_WIDTH = Device.screenWidth
const CARD_WIDTH = (224 / 360) * SCREEN_WIDTH
const CARD_HEIGHT = (166 / 360) * SCREEN_WIDTH
const IMAGE_HEIGHT = CARD_WIDTH * 0.5625

export const styles = StyleSheet.create({
  ContentContainer: {
    marginRight: 16,
    width: CARD_WIDTH,
    height: CARD_HEIGHT
  } as ViewStyle,

  VideoBGImageContainer: {
    width: CARD_WIDTH,
    height: IMAGE_HEIGHT,
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 0.5,
    borderColor: colors.palette.white008
  } as ImageStyle,

  CardTimingDetails: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
    marginHorizontal: 8,
    paddingBottom: 8
  } as ViewStyle,

  BigPlayVideoIcon: {
    width: 32,
    height: 32
  } as ImageStyle,

  VideoDuration: {
    color: colors.palette.greyA6A,
    fontSize: 10,
    fontFamily: fonts.regular,
    marginTop: 4
  } as TextStyle,
  VideoDurationNormal: {
    color: colors.palette.greyA6A,
    fontSize: 10,
    fontFamily: fonts.regular,
    lineHeight: 12
  },
  VideoTitle: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.greyF2,
    lineHeight: 16
  } as TextStyle,

  VideoDurationContainer: {
    marginTop: 4,
    alignSelf: 'flex-start'
  } as ViewStyle,

  VideoButtonText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.white
  } as TextStyle,
  VideoDetailsContainer: {
    paddingRight: 12,
    paddingTop: 8
  } as ViewStyle,
  CurrentProgress: {
    position: 'absolute',
    borderRadius: 4,
    top: 0,
    bottom: 0,
    left: 0,
    width: 0,
    backgroundColor: colors.palette.red
  } as ViewStyle,

  TotalProgress: {
    flexDirection: 'row',
    flex: 1,
    position: 'absolute',
    bottom: 0,
    zIndex: 10,
    width: '85%',
    height: 4,
    borderRadius: 4,
    backgroundColor: colors.palette.grey646,
    marginHorizontal: 16
  } as ViewStyle
})
