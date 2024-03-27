import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'
import { VIDEO_ASPECT_RATIO } from '@constants'

export const GRADIENT_COLORS = [
  colors.palette.blackR00,
  colors.palette.blackR50,
  colors.palette.black1619
]

export const styles = StyleSheet.create({

  ViewAll: {
    marginTop: 8,
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB
  } as TextStyle,

  ContentCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  OverlayWrapper: {
    flex: 1,
    width: '100%'
  } as ViewStyle,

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
    flexDirection: 'row',
    flex: 1,
    position: 'absolute',
    bottom: 0,
    zIndex: 10,
    width: '100%',
    height: 4,
    borderRadius: 4,
    backgroundColor: colors.palette.grey646
  } as ViewStyle,

  SeriesIcon: {
    height: 20,
    width: 20,
  } as ImageStyle,

  SeriesNumberStyle: {
    fontSize: 12,
    lineHeight: 15,
    color: colors.palette.white,
    fontFamily: fonts.medium,
  } as TextStyle,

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

  DescriptionBelowContainer: {
    height: 40,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    backgroundColor: colors.palette.black1619
  } as ViewStyle,

  DescriptionBelowBigContainer: {
    height: 62,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    backgroundColor: colors.palette.black1619,
  } as ViewStyle,

  PlayIconTouchableContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItem: 'center',
  } as ViewStyle,

  GradientBackground: {
    position: 'absolute',
    height: '40%',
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

  PlayImageAbsoluteMedium: {
    position: 'absolute',
    height: 32,
    width: 32,
    left: 12,
    bottom: 12
  } as ImageStyle,

  PlayImageAbsoluteSmall: {
    position: 'absolute',
    height: 32,
    width: 32,
    left: 8,
    bottom: 8,
  } as ImageStyle,

  ThumbnailImage: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

  TitleStyle: {
    flex: 1,
    color: colors.palette.white,
    fontSize: 10,
    lineHeight: 14,
    fontFamily: fonts.regular,
  } as TextStyle,

  BoldTitleStyle: {
    color: colors.palette.whiteFF,
    flex: 1,
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 19
  } as TextStyle,

  DurationStyle: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
  } as TextStyle,

  DurationBigStyle: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.palette.white,
  } as TextStyle,

  DurationContainer: {
    height: 16,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
    backgroundColor: colors.palette.gray26,
    overflow: 'hidden',
    borderRadius: 4,
    marginLeft: 8
  } as ViewStyle,

  LiveContainer: {
    height: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    backgroundColor: colors.palette.redA80,
    borderRadius: 4,
  } as ViewStyle,

  LiveStyle: {
    color: colors.palette.whiteFF,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 12
  } as TextStyle,

  LiveLottie: {
    height: 20,
    width: 20,
  },

  ViewAllVideoContainer: {
    height: 166,
    width: 224,
    borderRadius: 8,
    marginRight: 10,
    overflow: 'hidden',
    borderColor: colors.palette.grey353,
    backgroundColor: colors.palette.grey1F2,
    borderWidth: 0.5,
  } as ViewStyle,
  ViewAllShortsContainer: {
    width: Device.windowWidth * 0.33,
    height: Device.windowWidth * 0.59,
    borderRadius: 8,
    marginRight: 10,
    overflow: 'hidden',
    borderColor: colors.palette.grey353,
    backgroundColor: colors.palette.grey1F2,
    borderWidth: 0.5,
  },

  VideoContainer: {
    height: 166,
    width: 224,
    borderRadius: 8,
    marginRight: 10,
    overflow: 'hidden',
    borderColor: colors.palette.grey353,
    borderWidth: 0.5,
  } as ViewStyle,

  VideoVerticalContainer: {
    height: ((Device.windowWidth - 32) * VIDEO_ASPECT_RATIO) + 62,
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

  VideoPlayingContainer: {
    height: Device.windowWidth * VIDEO_ASPECT_RATIO,
    width: Device.windowWidth,
    overflow: 'hidden',
    borderColor: colors.palette.grey353,
    borderWidth: 0.5,
  } as ViewStyle,

  ViewAllSubSeriesContainer: {
    height: 180,
    width: 140,
    borderRadius: 8,
    marginRight: 10,
    borderColor: colors.palette.grey353,
    backgroundColor: colors.palette.grey1F2,
    borderWidth: 0.5,
    overflow: 'hidden'
  } as ViewStyle,

  SubSeriesContainer: {
    height: 180,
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

  UpcomingContainer: {
    height: 32,
    paddingHorizontal: 5,
    left: 10
  },
  Heading: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: colors.palette.redF27
  },
  DateTime: {
    fontSize: 8,
    color: colors.palette.redF27
  },
  PlayButtonContainer: {
    height: 24,
    backgroundColor: colors.palette.white,
  },
  PlayIcon: {
    transform: [{ rotateZ: '-90deg' }],
    marginRight: 3
  },
  PlayText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.blue01F
  }
})
