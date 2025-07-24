import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  EndOnContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 37
  } as ViewStyle,

  MarginTop: {
    marginTop: 10,
    marginBottom: 24
  },

  EndOnClock: {
    height: 12,
    width: 12,
    marginRight: 4
  } as ImageStyle,

  EndOnDot: {
    width: 2,
    height: 2,
    borderRadius: 2,
    marginRight: 2,
    backgroundColor: colors.palette.grayBE
  } as ViewStyle,

  EndOnText: {
    fontSize: 10,
    lineHeight: 14,
    marginRight: 2,
    color: colors.palette.greyD3D
  } as ViewStyle,

  EndOnTextMedium: {
    fontFamily: fonts.medium
  } as ViewStyle,

  Container: {
    position: 'relative',
    justifyContent: 'flex-end',
    alignItems: 'flex-end'
  } as ViewStyle,

  MarginBottom10: {
    marginBottom: -10
  } as ViewStyle,

  TopText: {
    width: '100%',
    fontSize: 16,
    lineHeight: 24,
    paddingTop: 4,
    letterSpacing: 0.08,
    color: colors.palette.greyF2,
    fontFamily: fonts.semibold,
    textAlign: 'center'
  },
  HeaderGradient: {
    height: 34,
    width: '100%',
    top: 0,
    position: 'absolute'
  },

  FirstInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 265,
    height: 70,
    paddingHorizontal: 10,
    paddingTop: 7
  } as ViewStyle,

  GraphIcon: {
    height: 32,
    width: 32,
    marginRight: 10
  } as ImageStyle,

  CellSeparatorView: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 20,
    left: 133
  } as ViewStyle,

  CellSeparator: {
    height: 24,
    width: 1
  } as ImageStyle,

  RowStyle: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UpDownIcon: {
    marginLeft: 2,
    height: 16,
    width: 16
  } as ImageStyle,

  Avatar: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    height: 110,
    width: 110
  } as ViewStyle,

  AvatarImgBox: {
    height: 90,
    width: 90,
    borderRadius: 40,
    marginBottom: 10,
    overflow: 'hidden'
  } as ViewStyle,

  AvatarImg: {
    height: 90,
    width: 90
  } as ImageStyle,

  AvatarInfoView: {
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  AvatarRingImg: { position: 'absolute', height: 110, width: 110 } as ImageStyle,

  AvatarInfo: {
    alignItems: 'center',
    height: 300,
    width: '100%'
  } as ViewStyle,

  AvatarInfoHome: {
    height: 280
  } as ViewStyle,

  PointsText: {
    fontSize: 10,
    color: colors.dim,
    fontFamily: fonts.regular
  } as TextStyle,

  TimeText: {
    fontSize: 12,
    color: colors.background,
    fontFamily: fonts.regular
  } as TextStyle,

  UserNameText: {
    fontSize: 16,
    lineHeight: 24,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,

  PoyInfoTitle: {
    fontSize: 11,
    lineHeight: 14,
    color: colors.palette.greyA6A
  } as TextStyle,

  PoyInfoValue: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,

  InfoPointsIcon: {
    marginLeft: 4,
    color: colors.palette.greyA6A
  },

  StateText: {
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.greyA6A,
    marginBottom: 0
  } as TextStyle,

  CountDownTimeText: {
    fontSize: 12,
    color: colors.background,
    fontFamily: fonts.bold
  } as TextStyle,

  NameText: {
    fontSize: 10,
    color: colors.text,
    fontFamily: fonts.semibold,
    paddingVertical: 2,
    marginTop: 10
  } as TextStyle,

  PrizeText: {
    fontFamily: fonts.bold,
    fontSize: 14,
    marginLeft: 5,
    includeFontPadding: false,
    color: colors.palette.white,
    paddingVertical: 2,
    textAlign: 'center'
  } as TextStyle,

  PreviousIconContainer: {
    padding: 3,
    backgroundColor: colors.background,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
    marginHorizontal: 5
  } as ViewStyle,

  NextIconContainer: {
    padding: 3,
    backgroundColor: colors.background,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: 30,
    height: 30,
    transform: [{ rotate: '180deg' }]
  } as ViewStyle,

  ButtonsContainer: {
    position: 'absolute',
    flexDirection: 'row',
    justifyContent: 'space-between',
    left: 15,
    right: 15,
    top: 80
  } as ViewStyle,

  LeaderboardUpdateView: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 24,
    width: 24,
    borderRadius: 10,
    position: 'absolute',
    top: 10,
    left: 10
  } as ViewStyle,

  TimeContainer: {
    position: 'absolute',
    right: 0,
    top: 0,
    backgroundColor: colors.palette.redA80,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    padding: 5
  } as ViewStyle,

  AvatarLottieContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  InfoIconContainer: {
    margin: 8,
    alignSelf: 'flex-start'
  } as ViewStyle
}))
