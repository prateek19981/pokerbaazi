import { Device } from '@baazi-games/rn-utils-device'
import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  UserRankContainer: {
    position: 'absolute',
    top: 0,
    left: 16,
    right: 16,
    bottom: 0,
    justifyContent: 'center',
    alignSelf: 'center'
  },
  PlayAtleast1: {
    height: 22,
    width: Device.screenWidth - 32,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  },
  PlayAtleast1Text: {
    fontSize: 10,
    lineHeight: 16,
    color: colors.palette.greyF2
  },
  InfoPointsIcon: {
    marginLeft: 4,
    color: colors.palette.greyA6A
  },

  LinearGradientContainer1: {
    width: Device.screenWidth - 32,
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.blue072D,
    position: 'relative'
  } as ViewStyle,

  LinearGradientContainer: {
    height: Device.screenWidth * 0.14634146341463414,
    width: Device.screenWidth - 32,
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 8
  } as ViewStyle,

  LinearGradientContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%'
  } as ViewStyle,

  RankBox: {
    marginLeft: 16,
    marginRight: 4,
    alignItems: 'center'
  } as ViewStyle,

  TextParagraph: {
    marginTop: 4,
    fontSize: 14,
    lineHeight: 16,
    color: colors.palette.white,
    fontFamily: fonts.bold
  } as TextStyle,

  TextPrimaryBlack: {
    fontSize: 13,
    marginRight: 1,
    color: colors.text,
    fontFamily: fonts.medium
  } as TextStyle,

  TextPrimaryLevel: {
    fontSize: 14,
    color: colors.text,
    fontFamily: fonts.medium
  } as TextStyle,

  StatePrimary: {
    marginTop: 2,
    fontSize: 11,
    lineHeight: 14,
    color: colors.palette.greyA6A,
    textAlign: 'left'
  } as TextStyle,

  UpDownIcon: {
    width: 16,
    height: 16
  } as ImageStyle,

  TextPrimary: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.palette.greyF2,
    fontFamily: fonts.medium,
    textAlign: 'left'
  } as TextStyle,

  FistItemRowContent: {
    flex: 0.5,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  SecondItemRowContent: {
    flex: 1,
    alignItems: 'flex-start',
    marginRight: 30,
    marginLeft: 16,
    justifyContent: 'center'
  } as ViewStyle,

  ThirdItemRowContent: {
    flexDirection: 'row',
    width: '20%',
    marginRight: 30,
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  FourthItemRowContent: {
    minWidth: '16%',
    alignItems: 'center',
    paddingEnd: 2,
    justifyContent: 'flex-start',
    flexDirection: 'row',
    overflow: 'hidden'
  } as ViewStyle,

  LinearGradientText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14
  } as TextStyle,
  PrizeIcon: {
    width: 16,
    height: 16,
    marginRight: 5
  },
  VipWinnerBackdrop: {
    alignSelf: 'center',
    position: 'absolute',
    zIndex: -1,
    top: -3,
    height: '120%',
    width: '105%'
  }
}))
