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
    marginBottom: 40 * Device.tableScale,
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
    zIndex: 10,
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

  RegisterCTAButtonContainer: {},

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

  BannerStyle1: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 1.95,
  },

  BannerStyle2: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 1.95,
  },

  BannerStyle3: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 1.95,
  },

  BannerStyle4: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 1.79,
    zIndex: 1,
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

  TournamentsContainer: {
    width: Device.screenWidth / 1.1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 11 * Device.tableScale,
  },

  TournamentImage: {
    width: Device.screenWidth / 2.3,
    height: Device.screenWidth / 3.2
  },

  BannerStyle5: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 2.8,
    marginTop: -45 * Device.tableScale,
    marginBottom: 6 * Device.tableScale
  },

  BannerStyle6: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 2,
  },

  BannerStyle7: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 2,
  },

  BannerStyle8: {
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 2,
    alignItems: 'center'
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
    width: Device.screenWidth / 1.1,
    height: Device.screenWidth / 1.95,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.palette.yellowC0E,
  } as ViewStyle,

  VideoMargin1: {
    marginTop: 15 * Device.tableScale,
    marginBottom: 14 * Device.tableScale,
  },

  VideoMargin2: {
    marginTop: 13 * Device.tableScale,
    marginBottom: 15 * Device.tableScale,
  },

  VideoErrorMessage: {
    backgroundColor: colors.palette.white,
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  } as ViewStyle,

  IconContainer: {
    position: 'absolute',
    bottom: 20 * Device.tableScale,
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
  } as ViewStyle,

  SocialMediaIconContainer: {
    marginHorizontal: 8,
  } as ViewStyle,

  SocialMediaIcon: {
    width: 35,
    height: 35,
  } as ImageStyle,

})
