import { createStyleSheet, fonts } from '@theme'
import { Device } from '@utils'
import { TextStyle, ViewStyle, ImageStyle } from 'react-native'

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
    height: Device.screenHeight / 5,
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
    paddingTop: 24,
    paddingBottom: 36,
    borderRadius: 16,
    borderWidth: 0.4,
    borderColor: colors.palette.greyE2D,
    marginTop: 24,
    zIndex: 5
  },
  NameText: {
    color: colors.palette.goldAE,
    fontSize: 14,
    fontFamily: fonts.bold,
    lineHeight: 17,
    marginBottom: 8
  },
  LetterText: {
    color: colors.palette.gre7A7,
    fontSize: 12,
    fontFamily: fonts.medium,
    lineHeight: 18
  },
  LetterImage: {
    width: 144,
    height: 94
  },
  CenterContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: Device.screenHeight * 0.6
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
    width: 38,
    height: 43,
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
    lineHeight: 15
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
    height: Device.screenHeight - 104
  },
  BottomContainer: {
    height: 104,
    backgroundColor: colors.palette.transparent,
    paddingBottom: 34,
    paddingTop: 10,
    width: '100%'
  } as ViewStyle,
  ArrowDown: {
    transform: [{ rotate: '90deg' }],
    fontFamily: fonts.bold
  },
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
  PowerUpCard: {
    height: 167,
    marginHorizontal: 16
  },
  CardsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 8
  },
  VerticleLines: {
    marginHorizontal: 2,
    flexDirection: 'row',
    alignItems: 'center'
  },
  FirstLine: {
    backgroundColor: colors.palette.black020,
    height: 5,
    width: 1,
    marginHorizontal: 2
  },
  SecondLine: {
    backgroundColor: colors.palette.black020,
    height: 9,
    width: 1,
    marginHorizontal: 2
  },
  ThirdLine: {
    backgroundColor: colors.palette.black020,
    height: 13,
    width: 1,
    marginHorizontal: 2
  },
  RightPart: {
    transform: [{ rotateZ: '180deg' }],
    flexDirection: 'row',
    alignItems: 'center'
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
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 10
  },
  LottieStyle: { width: '100%', height: '100%' },
  CrossIcon: {
    position: 'absolute',
    top: 44,
    right: 15,
    padding: 4,
    borderRadius: 120,
    backgroundColor: colors.palette.black008,
    justifyContent: 'center',
    alignItems: 'center'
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
