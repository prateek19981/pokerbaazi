import { YOUTUBE_SHORTS_FRAME_HEIGHT } from '@constants'
import { colors, fonts, palette } from '@theme'
import { Device } from '@utils'
import { ViewStyle, StyleSheet, TextStyle, ImageStyle } from 'react-native'

const BOTTOM_THUMBNAIL_OFFSET = (16 + ((Device.screenHeight - (Device.windowWidth * 16) / 9) / 2 ) - (Device.statusBarHeight / 2))

export const styles = StyleSheet.create({
  WebViewContent: {
    flex: 1,
    height: YOUTUBE_SHORTS_FRAME_HEIGHT
  } as ViewStyle,
  ThumbnailImage: {
    position: 'absolute',
    height: '100%',
    width: '100%'
  },
  LoaderBackground: {
    height: YOUTUBE_SHORTS_FRAME_HEIGHT,
    width: '100%',
    alignSelf: 'center',
    justifyContent: 'center',
    position: 'absolute',
    zIndex: 9999,
    backgroundColor: colors.palette.black00
  } as ViewStyle,
  PlayPauseButton: {
    top: '45%',
    position: 'absolute',
    alignSelf: 'center'
  } as ViewStyle,
  ShareButton: {
    top: 0,
    height: 50,
    right: 0,
    width: '20%',
    position: 'absolute',
    alignItems: 'flex-end',
    justifyContent: 'center'
  } as ViewStyle,
  BackButton: {
    position: 'absolute',
    top: Device.isAndroid ? 85 : 65,
    right: 14
  } as ViewStyle,
  MuteButton: {
    marginTop: 20
  } as ViewStyle,
  FireButton: {
  } as ViewStyle,
  FireSoundContainer: {
    bottom: BOTTOM_THUMBNAIL_OFFSET,
    position: 'absolute',
    zIndex: 10,
    right: 16
  } as ViewStyle,
  CategoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '75%'
  } as ViewStyle,
  ShareBackgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'flex-end'
  } as ViewStyle,
  ShareIcon: {
    marginRight: 16
  } as ViewStyle,
  CategoryTitle: {
    fontSize: 16,
    lineHeight: 19,
    marginRight: 4,
    fontFamily: fonts.semibold,
    color: colors.palette.greyE9E
  } as TextStyle,
  Loader: {
    backgroundColor: colors.palette.blackT80,
    alignSelf: 'center',
    height: 70,
    width: 70,
    borderRadius: 35,
    alignItems: 'center',
    justifyContent: 'center',
    paddingLeft: 2
  } as ViewStyle,
  FireCountText: {
    fontSize: 12,
    lineHeight: 12,
    fontFamily: fonts.medium,
    color: palette.white,
    alignSelf: 'center',
    marginTop: 6
  } as TextStyle,
  FireLottie: {
    width: 180,
    height: 180,
    position: 'absolute',
    right: -32,
    zIndex: 10,
    bottom: 130
  } as ImageStyle,
  FireLottieWithText: {
    width: 180,
    height: 180,
    position: 'absolute',
    right: -32,
    zIndex: 10,
    bottom: BOTTOM_THUMBNAIL_OFFSET + 40
  } as ImageStyle,
  TagsScrollContainer: {
    minHeight: 24,
    marginTop: 12
  } as ViewStyle,

  TagsContentContainer: {} as ViewStyle,

  SingleTagContainer: {
    padding: 4,
    paddingHorizontal: 12,
    marginRight: 8,
    borderColor: colors.palette.white008,
    backgroundColor: palette.transparent,
    borderWidth: 1,
    borderRadius: 44
  } as ViewStyle,
  Tag: {
    color: colors.palette.blue100,
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14
  } as TextStyle,
  NameTagDataContainer: {
    bottom: BOTTOM_THUMBNAIL_OFFSET,
    position: 'absolute',
    zIndex: 9999,
    left: 16,
    width: '80%'
  } as ViewStyle,
  FireBtnStyle: {
    height: 28,
    width: 28
  } as ImageStyle
})
