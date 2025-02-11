import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyle = createStyleSheet((colors) => ({
  InnerContainer1: {
    flexDirection: 'row',
    paddingVertical: 24,
    paddingHorizontal: 16,
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  ImageAicIcons: {
    marginRight: 16,
    height: 40,
    width: 40
  } as ImageStyle,

  InnerContainer2: {
    borderTopWidth: 1,
    borderColor: colors.palette.greyE9E,
    paddingTop: 20,
    paddingBottom: 24,
    paddingHorizontal: 16
  } as ViewStyle,

  PointsContainer: {
    paddingTop: 4,
    alignItems: 'center',
    flexDirection: 'row'
  },
  Dot: {
    fontFamily: fonts.semibold,
    color: colors.palette.gre7A7,
    fontSize: 12,
    lineHeight: 15,
    paddingRight: 4
  },

  TitleStyle: {
    color: colors.palette.goldAE,
    fontFamily: fonts.semibold
  } as TextStyle,

  TextStyle: {
    color: colors.palette.black212,
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: 0.09
  } as TextStyle,

  TransitionContainer: {
    paddingHorizontal: 8,
    paddingVertical: 8,
    flexDirection: 'column',
    alignItems: 'flex-start',
    borderRadius: 8,
    backgroundColor: colors.palette.whiteFB
  } as ViewStyle,

  BodyTextStyle: {
    color: colors.palette.black212,
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 0.05,
    fontFamily: fonts.semibold
  } as TextStyle,

  BodyDetailTextStyle: {
    color: colors.palette.gre7A7,
    textAlign: 'center',
    fontSize: 10,
    lineHeight: 12,
    letterSpacing: 0.05
  },

  ButtonDisabledContainer: {
    backgroundColor: colors.palette.grey909
  } as ViewStyle,

  ChangeNowBtn: {
    width: '100%',
    marginTop: 16,
    marginBottom: 10,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.yellowB5
  } as ViewStyle,

  ChangeNowBtnText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  } as TextStyle,

  HiddenInput: {
    height: 0.01,
    opacity: 0.01
  } as ViewStyle,

  PlaceholderStyle: {
    backgroundColor: colors.palette.white,
    fontSize: 14,
    paddingHorizontal: 6,
    marginTop: 12,
    marginHorizontal: 10,
    color: colors.palette.grey54F
  } as TextStyle,

  ErrorPlaceholderStyle: {
    backgroundColor: colors.screenBackgroundColorHigh,
    fontSize: 14,
    paddingHorizontal: 6,
    marginTop: 10,
    marginHorizontal: 10,
    color: colors.palette.red61E
  } as TextStyle,

  ErrorTextStyle: {
    fontSize: 10,
    marginTop: 16,
    marginLeft: -8,
    height: 40,
    color: colors.palette.redD5
  } as TextStyle,

  InputStyle: {
    color: colors.palette.black1D1
  } as TextStyle,

  BetterInputContainer: {
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.palette.grey54F,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginVertical: 24,
    marginHorizontal: 0
  },

  ErrorInputContainer: {
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: colors.palette.redD5,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginVertical: 34,
    marginHorizontal: 0
  }
}))
