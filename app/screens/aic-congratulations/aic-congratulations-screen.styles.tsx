import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'

const AIC_MEMBER_CARD_ASPECT_RATIO = 176 / 328

export const makeStyles = createStyleSheet((colors) => ({
  OuterContainer: {
    flex: 1,
    backgroundColor: colors.palette.white,
    justifyContent: 'space-between'
  } as ViewStyle,
  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    elevation: 7
  } as ViewStyle,
  GradientBg: {
    width: '100%',
    height: Device.screenHeight / 2,
    position: 'absolute',
    overflow: 'visible'
  },
  LinesHeaderBg: {
    width: '100%',
    height: Device.screenHeight / 4,
    position: 'absolute',
    overflow: 'visible'
  },
  TopContainer: {
    gap: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Device.screenHeight * 0.165,
    paddingHorizontal: 16
  } as ViewStyle,

  CongratsUser: {
    color: colors.palette.brownAE,
    textAlign: 'center',
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 20
  } as TextStyle,
  OfficiallyMember: {
    color: colors.palette.gre7A7,
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 18
  } as TextStyle,
  CircularBg: {
    width: '100%',
    overflow: 'visible',
    paddingTop: 33,
    paddingBottom: 61.3
  },

  AICCard: {
    marginTop: 23.71,
    width: Device.screenWidth - 32,
    height: AIC_MEMBER_CARD_ASPECT_RATIO * (Device.screenWidth - 32),
    marginBottom: 16
  } as ViewStyle,
  AICCardBg: {
    width: Device.screenWidth,
    height: 400,
    position: 'absolute',
    top: 0,
    left: 0
  },
  AICCardContainer: {
    alignItems: 'center'
  },
  AICCardIcon: {
    width: Device.screenWidth - 32,
    height: AIC_MEMBER_CARD_ASPECT_RATIO * (Device.screenWidth - 32)
  } as ImageStyle,

  AicLogoContainer: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AicLogoIcon: {
    width: 60,
    height: 68
  } as ImageStyle,
  MemberCardDetails: {
    position: 'absolute',
    bottom: 18,
    left: 18,
    right: 18,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  MemberCardTitle: {
    color: colors.palette.grey050,
    fontSize: 9,
    fontFamily: fonts.medium
  } as TextStyle,

  MemberCardExpiryText: {
    color: colors.palette.grey050,
    fontSize: 9,
    fontFamily: fonts.medium,
    textAlign: 'right'
  } as TextStyle,

  MemberCardValue: {
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.semibold,
    marginTop: 4
  } as TextStyle,
  Flex1: {
    flex: 1
  } as ViewStyle,
  MiddleContainer: {
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,
  MembershipCardText: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,
  MembershipGradient: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 16,
    color: colors.palette.goldAE
  } as TextStyle,
  ValidityContainer: {
    flexDirection: 'row',
    paddingVertical: 10,
    width: Device.screenWidth - 32,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.yellow181
  } as TextStyle,
  ValidUntil: {
    color: colors.palette.brown200,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 10
  } as TextStyle,
  ValidDate: {
    color: colors.palette.brown200,
    fontFamily: fonts.bold,
    fontSize: 10,
    lineHeight: 10
  } as TextStyle,
  BottomContainer: {
    marginBottom: 34,
    gap: 24.67,
    paddingHorizontal: 16
  } as ViewStyle,
  TapBelowText: {
    color: colors.palette.gre7A7,
    textAlign: 'center',
    fontSize: 12
  } as TextStyle,
  ButtonStyle: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.yellowB5,
    height: 48
  },
  ButtonTextStyle: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.medium
  },
  Lottie1: {
    width: 140,
    height: 140,
    position: 'absolute',
    transform: [{ rotate: '90deg' }],
    zIndex: -4,
    right: -30,
    justifyCOntent: 'center',
    alignItems: 'center',
    top: -38
  },
  Lottie2: {
    width: 140,
    height: 140,
    position: 'absolute',
    transform: [{ scaleX: -1 }, { rotate: '90deg' }],
    zIndex: -4,
    left: -30,
    justifyCOntent: 'center',
    alignItems: 'center',
    top: -38
  }
}))
