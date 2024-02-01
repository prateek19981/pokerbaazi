import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const GRADIENT_COLORS = [
  colors.palette.blackTransparent,
  colors.palette.blackTransparent,
  colors.palette.grey0A,
  colors.palette.grey0A,
  colors.palette.black1619,
  colors.palette.black1619,
  colors.palette.black1619
]
export const styles = StyleSheet.create({
  ShareContainer: {
    position: 'absolute',
    right: 10,
    top: 0,
    bottom: 0,
    justifyContent: 'center'
  } as ViewStyle,
  CurrentProgress: {
    position: 'absolute',
    borderRadius: 4,
    top: 0,
    bottom: 0,
    left: 0,
    width: 0,
    backgroundColor: colors.palette.red,
  } as ViewStyle,
  TotalProgress: {
    position: 'absolute',
    bottom: 0,
    zIndex: 10,
    flexDirection: 'row',
    width: '100%',
    height: 4,
    borderRadius: 4,
    color: colors.palette.grey
  } as ViewStyle,
  SeriesIcon: {
    alignSelf: 'center',
    height: 20,
    width: 20,
    marginRight: 5
  } as ImageStyle,
  SeriesNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,
  OverlayDescriptionContainer: {
    position: 'absolute',
    bottom: 8,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 10,
  } as ViewStyle,
  PlayIconTouchableContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItem: 'center',
  } as ViewStyle,
  GradientBackground: {
    position: 'absolute',
    height: '50%',
    bottom: 0,
    right: 0,
    left: 0,
  } as ViewStyle,
  AbsoluteFillObject: {
    ...StyleSheet.absoluteFillObject,
  } as ViewStyle,
  PlayImage: {
    alignSelf: 'center',
    height: 40,
    width: 40,
  } as ImageStyle,
  ThumbnailImage: {
    height: '100%',
    width: '100%',
  } as ImageStyle,
  TitleStyle: {
    color: colors.palette.whiteFF,
    flex: 1,
  } as TextStyle,
  BoldTitleStyle: {
    color: colors.palette.whiteFF,
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 16,
  } as TextStyle,
  DurationStyle: {
    backgroundColor: colors.palette.black00,
    color: colors.palette.whiteFF,
    overflow: 'hidden',
    paddingHorizontal: 4,
    borderRadius: 4,
    textAlignVertical: 'center'
  },
  LiveStyle: {
    backgroundColor: colors.palette.red,
    color: colors.palette.whiteFF,
    borderRadius: 10,
  } as TextStyle,
  VideoContainer: {
    height: 126,
    width: 224,
    borderRadius: 8,
    marginRight: 10,
    overflow: 'hidden',
    borderColor: colors.palette.grey353,
    borderWidth: 0.5,
  } as ViewStyle,
  VideoVerticalContainer: {
    height: (Device.windowWidth - 32) * 9 / 16,
    width: Device.windowWidth - 32,
    borderRadius: 8,
    marginTop: 16,
    overflow: 'hidden',
    borderColor: colors.palette.grey353,
    borderWidth: 0.5,
  } as ViewStyle,
  ShortsContainer: {
    height: 213,
    width: 120,
    borderRadius: 8,
    marginRight: 10,
    borderColor: colors.palette.grey353,
    borderWidth: 0.5,
    overflow: 'hidden'
  } as ViewStyle,
  ShortsPlayingContainer: {
    height: Device.windowHeight,
    width: Device.windowWidth,
    borderRadius: 8,
    marginRight: 10,
    borderColor: colors.palette.grey353,
    borderWidth: 0.5,
    overflow: 'hidden'
  } as ViewStyle,
  CarouselContainer: {
    aspectRatio: 1.7,
    width: Device.windowWidth,
    overflow: 'hidden',
    borderColor: colors.palette.grey353,
    borderWidth: 0.5,
  } as ViewStyle,
  SubSeriesContainer: {
    height: 140,
    width: 140,
    borderRadius: 8,
    marginRight: 10,
    borderColor: colors.palette.grey353,
    borderWidth: 0.5,
    overflow: 'hidden'
  } as ViewStyle,

  PokerTvContainer: {
    flexDirection: 'row',
  } as ViewStyle,
})
