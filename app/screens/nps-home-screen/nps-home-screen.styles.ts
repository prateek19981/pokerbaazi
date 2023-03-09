import { Device } from '@utils'
import { colors, fonts } from '@theme'
import { ImageStyle, StyleSheet, ViewStyle } from 'react-native'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.black00,
  } as ViewStyle,

  ScrollViewContainer: {
    flex: 1,
  },

  HeaderStyle: {
    backgroundColor: colors.palette.black00,
    paddingVertical: 10,
  } as ViewStyle,

  CommonContainer: {
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.palette.yellowC0E,
    overflow: 'hidden',
  },

  ContentContainerStyle: {
    alignItems: 'center',
  },

  VideoContainer: {
    borderRadius: 16,
    overflow: 'hidden',
    width: Device.screenWidth,
    height: Device.screenHeight / 1.44,
    alignItems: 'flex-start',
    marginBottom: 40,
  },

  VideoBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 1
  },

  VideoImageErrorBackground: {
    width: '100%',
    height: '100%',
  },

  VideoLong: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    zIndex: 1,
  },

  VideoShort: {
    width: '100%',
    height: '100%',
  },

  LocalVideo: {
    width: '100%',
    height: '100%',
    zIndex: 10
  },

  ShortVideoContainer: {
    display: 'none',
    width: '100%',
    height: '100%',
  },

  ButtonsContainer: {
    position: 'absolute',
    top: Device.screenHeight / 1.44,
    width: Device.screenWidth,
    alignItems: 'center',
    flexDirection: 'row',
    zIndex: 2
  },

  LeftCTAButtonContainer: {
    position: 'absolute',
    left: 2,
    zIndex: 1,
  },

  RightCTAButtonContainer: {
    position: 'absolute',
    right: 2,
  },

  RegisterCTAButtonContainer: {
    alignSelf: 'center'
  },

  LeftCTAButton: {
    width: Device.screenWidth / 1.88,
    height: Device.screenWidth / 4,
    zIndex: 1,
  },

  RightCTAButton: {
    width: Device.screenWidth / 1.88,
    height: Device.screenWidth / 4,
  },

  MainCTAButton: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 6.5,
    marginBottom: 10 * Device.tableScale,
  },

  StaticBannerStyle: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 1.95,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
  } as ImageStyle,

  TourneyBannersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    justifyContent: 'space-evenly',
    padding: 5,
    zIndex: -1
  } as ViewStyle,

  TourneyPopularBackgroundContainer: {
    width: Device.screenWidth,
    justifyContent: 'center'
  },

  TourneyPopularBackground: {
    width: Device.screenWidth,
    height: Device.screenWidth * 171 / 376,
    position: 'absolute'
  },

  TourneyPopular: {
    width: Device.screenWidth - 150,
    height: (Device.screenWidth - 150) * 67 / 213,
    alignSelf: 'center',
    marginVertical: 30
  },

  TourneyMainBanner: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 2.8,
  },

  TourneyBanner: {
    width: Device.screenWidth / 2.3,
    height: Device.screenWidth / 3.2,
    marginBottom: 10
  },

  BackShadow: {
    width: Device.screenWidth,
    height: Device.screenWidth / 1.79,
    alignItems: 'center',
    marginTop: -40 * Device.tableScale,
    justifyContent: 'center',
  },

  PopularTournaments: {
    width: Device.screenWidth / 1.6,
    height: Device.screenWidth / 5,
  },

  TnCContainer: {
    width: Device.screenWidth,
    paddingVertical: 16,
    paddingHorizontal: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 15,
    backgroundColor: colors.palette.blackFF
  } as ViewStyle,

  Flex: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  TnCTitle: {
    fontFamily: fonts.medium,
    color: colors.palette.greyBDB,
    fontSize: 14,
    marginLeft: 10,
  },

  ReadMoreText: {
    fontFamily: fonts.medium,
    color: colors.palette.yellowE31,
    fontSize: 13,
  },

  ArrowRight: {
    transform: [{ rotate: '90deg' }],
    marginLeft: 5,
  },

  YoutubeVideoContainer: {
    width: Device.screenWidth - 40,
    height: Device.screenWidth / 1.95,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.palette.yellowC0E,
    marginTop: 13,
    marginBottom: 15,
    marginHorizontal: 20,
  } as ViewStyle,

  YoutubeVideoPlaceholderImage: {
    width: '100%',
    height: '100%',
  } as ViewStyle,

  VideoMargin1: {
    marginTop: 15 * Device.tableScale,
    marginBottom: 14 * Device.tableScale,
  },

  VideoErrorMessage: {
    backgroundColor: colors.palette.white,
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  } as ViewStyle,

  SocialMediaIconContainer: {
    marginBottom: 30,
    marginHorizontal: 8,
  } as ViewStyle,

  SocialMediaIcon: {
    width: 35,
    height: 35,
  } as ImageStyle,

  HorizontalListItemContainer: {
    width: Device.screenWidth,
    paddingHorizontal: 10,
  },

  HorizontalListImage: {
    height: 70,
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden',
    marginBottom: 10
  },

  SectionBannerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  SectionBannersScrollableView: {
    marginTop: 16,
    flexGrow: 1,
    flexDirection: 'row',
  } as ViewStyle,

})
