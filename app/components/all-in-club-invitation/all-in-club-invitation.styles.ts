import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { TextStyle, ViewStyle, ImageStyle } from 'react-native'
const LOTTIE_HEIGHT = (400 / 440) * Device.screenWidth

export const makeStyles = createStyleSheet((colors) => ({
  SwipeContentStyle: {
    justifyContent: 'flex-end'
  } as ViewStyle,
  MainContainer: {
    heigth: Device.screenHeight,
    backgroundColor: colors.palette.white
  },
  HeaderContainer: {
    overflow: 'visible',
    height: 200,
    justifyContent: 'flex-end'
  },
  PrimaryHeaderText: {
    color: colors.palette.goldAE,
    textAlign: 'center',
    fontSize: 24,
    fontFamily: fonts.bold,
    lineHeight: 29,
    marginBottom: 8
  },
  CongratsHeader: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  SecondaryHeaderText: {
    color: colors.palette.gre7A7,
    textAlign: 'center',
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 19
  },
  LetterContainer: {
    marginHorizontal: 24,
    paddingHorizontal: 16,
    paddingTop: 32,
    paddingBottom: 32,
    borderRadius: 16,
    borderWidth: 0.4,
    borderColor: colors.palette.greyE2D,
    marginTop: 24,
    zIndex: 5,
    marginBottom: 8,
    minHeight: Device.screenHeight * .3,
    width: Device.screenWidth - 48
  },
  NameText: {
    color: colors.palette.goldAE,
    fontSize: 16,
    fontFamily: fonts.bold,
    lineHeight: 17,
    marginBottom: 8
  },
  LetterText: {
    color: colors.palette.gre7A7,
    fontSize: 14,
    fontFamily: fonts.medium,
    lineHeight: 18
  },
  LetterImage: {
    width: 144,
    height: 94
  },
  CenterContainer: {
    alignItems: 'center',
    minHeight: Device.screenHeight * 0.4,
    justifyContent: 'center'
  },
  LinesHeaderBg: {
    width: '100%',
    height: Device.screenHeight / 4,
    position: 'absolute',
    overflow: 'visible'
  },
  GradientBg: {
    width: '100%',
    height: Device.screenHeight / 2,
    position: 'absolute',
    overflow: 'visible'
  },
  AicHeaderContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  },
  AicLogo: {
    width: 63,
    height: 72,
    position: 'absolute',
    zIndex: 10
  } as ImageStyle,
  AicHeaderText: {
    color: colors.palette.goldAE,
    fontSize: 24,
    fontFamily: fonts.bold,
    lineHeight: 29
  },
  ExclusiveText: {
    color: colors.palette.goldAE,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 15,
    letterSpacing: 0.72
  },
  UserNameContainer: {
    borderRadius: 8,
    borderWidth: 0.4,
    borderColor: colors.palette.orange61,
    backgroundColor: colors.palette.orange14,
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginTop: 12,
    alignItems: 'center'
  },
  AvatarIcon: {
    width: 24,
    height: 24,
    marginRight: 8
  },
  userIdText: {
    color: colors.palette.grey373,
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17
  },
  ButtonTitle: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 19
  } as TextStyle,
  ButtonContainer: {
    paddingVertical: 14.5,
    marginHorizontal: 16,
    backgroundColor: colors.palette.yellowB5,
    borderRadius: 8,
    borderWidth: 0
  } as ViewStyle,
  ScrollView: {
    width: '100%',
    height: Device.screenHeight
  },
  ScrollContentContainerStyle: {
    paddingBottom: 104
  },
  BottomContainer: {
    height: 104,
    backgroundColor: colors.palette.white,
    paddingBottom: 34,
    paddingTop: 10,
    width: '100%',
    position: 'absolute',
    top: Device.screenHeight - 104
  } as ViewStyle,
  ViewMoreContainer: {
    height: 104,
    backgroundColor: colors.palette.white,
    paddingBottom: 34,
    paddingTop: 10,
    width: '100%',
    position: 'absolute',
    top: Device.screenHeight - 95
  } as ViewStyle,
  ViewBenefitContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,
  ViewBenefitsText: {
    fontSize: 16,
    fontFamily: fonts.medium,
    lineHeight: 19,
    paddingBottom: 8
  } as TextStyle,
  Arrow: {
    width: 8,
    height: 5,
    marginBottom: 6,
    opacity: 1
  } as ImageStyle,
  OpacityLow: {
    opacity: 0.5
  },
  OpacityMid: {
    opacity: 0.7
  },
  HeaderRow: {
    marginVertical: 24,
    flexDirection: 'row',
    alignItems: 'center'
  },
  HeaderText: {
    color: colors.palette.grey909,
    fontSize: 14,
    fontFamily: fonts.semibold
  },
  HeaderGradient: {
    height: 1,
    flex: 1
  },
  MediumText: {
    fontFamily: fonts.medium
  },
  LottieContainer: {
    width: Device.screenWidth,
    height: LOTTIE_HEIGHT,
    position: 'absolute',
    top: 10 + (Device.screenHeight / 2) - 200 - LOTTIE_HEIGHT / 2
  },
  LottieStyle: { width: '100%', height: '100%', zIndex: -1 },
  CrossIcon: {
    position: 'absolute',
    top: 44,
    right: 15,
    padding: 4,
    borderRadius: 120,
    backgroundColor: colors.palette.black008,
    justifyContent: 'center',
    alignItems: 'center',

  },
  AllInClubText: {
    fontSize: 24,
    fontFamily: fonts.medium,
    lineHeight: 29
  },
  BoldText: {
    fontFamily: fonts.bold
  },
  ButttonTopText: {
    fontSize: 12,
    marginBottom: 4,
    color: colors.palette.grey909,
    textAlign: 'center'
  }
}))
