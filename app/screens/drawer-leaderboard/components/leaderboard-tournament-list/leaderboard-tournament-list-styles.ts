import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CardContainer: {
    paddingTop: 25,
    paddingHorizontal: 0,
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
  } as ViewStyle,

  TournamentCardContainer: { paddingTop: 15 },

  CardName: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  MotivationTextContainer: {
    position: 'absolute',
    right: 0,
    paddingHorizontal: 5,
    borderBottomLeftRadius: 5,
    borderTopRightRadius: 5,
    backgroundColor: colors.palette.lightblue10
  } as TextStyle,

  MotivationText: {
    color: colors.palette.lightblue,
    fontFamily: fonts.medium,
    fontSize: 11,
  } as TextStyle,

  CardNameText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'left',
    marginLeft: 8,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  Description: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    textAlign: 'left',
    color: isDark ? colors.palette.greyCC : colors.palette.grey70,
    marginLeft: 8,
    marginTop: 4
  } as TextStyle,

  ValueText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 20,
    textAlign: 'left',
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  PrizeText: {
    color: colors.palette.yellowE8,
  } as TextStyle,

  ItemText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    textAlign: 'center',
    color: colors.palette.grey70,
  } as TextStyle,

  ValueConatiner: {
    justifyContent: 'space-around',
    flexDirection: 'row',
    marginTop: 30,
  } as ViewStyle,

  CashValueContainer: {
    flexDirection: 'row',
    height: 32,
    marginTop: 14,
    alignItems: 'center',
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
  } as ViewStyle,

  ItemContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
  } as ViewStyle,

  CashItemContainer: {
    // width: 130,
    flex: 0.3,
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
    paddingHorizontal: 10,
  } as ViewStyle,

  EmptyList: {
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.screenWidth,
    position: 'absolute',
  } as ViewStyle,

  GameTypeBadge: {
    minWidth: 64,
    minHeight: 20,
    position: 'absolute',
    top: -10,
    left: 14,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 19,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
  } as TextStyle,

  ActiveTextContainer: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    borderTopLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 10,
    width: 120,
    flexDirection: 'row',
    justifyContent: 'space-around',
    height: 32,
    alignItems: 'center',
    backgroundColor: colors.palette.green0F,
  } as ViewStyle,

  ActiveText: {
    fontSize: 14,
    color: colors.palette.white,
  } as TextStyle,

  Arrow: {
    borderColor: colors.palette.white,
    borderTopWidth: 0,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderLeftWidth: 0,
    padding: 3,
    transform: [{ rotate: '-45deg' }],
  } as TextStyle,

  ArrowWrapper: {
    justifyContent: 'center',
  } as ViewStyle,

  ArrowPosition: {
    top: 2,
    bottom: 5,
    left: 5,
    right: 5,
  },

  InActiveArrow: {
    marginLeft: 'auto',
    marginRight: 13,
  },

  PB: {
    paddingBottom: 20,
  },

  InfoContainer: {
    height: 56,
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    backgroundColor: isDark ? colors.palette.black18 : colors.palette.grayF7
  } as ViewStyle,

  StatDescriptionText: {
    fontFamily: fonts.regular,
    fontSize: 11,
    color: isDark ? colors.palette.greyCC : colors.palette.grey79,
  } as TextStyle,

  StatText: {
    fontFamily: fonts.regular,
    fontSize: 18,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  StatDataWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  StatIcon: {
    height: 16,
    width: 16,
    marginRight: 4
  } as ImageStyle,

  CountDown: {
    color: isDark ? colors.palette.redF9 : colors.palette.redA80,
    fontFamily: fonts.medium,
    fontSize: 12,
  } as TextStyle,

  StopWatchContainer: {
    flexDirection: 'row',
    marginHorizontal: 8
  } as ViewStyle,

  DescriptionContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  CardImage: {
    width: 104,
    height: 96,
    marginLeft: 5,
  },
  ContentContainer: {
    height: 96,
    marginLeft: 16,
    justifyContent: 'space-between',
    width: Device.screenWidth - 168,
  },
  TournamentName: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black00,
  },
  CardSubText: {
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey777,
    marginBottom: 15,
  },
  PriceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  SmallCupIcon: { height: 19, width: 19 },
  PrizePoolText: {
    fontFamily: fonts.medium,
    fontSize: 20,
    marginLeft: 5,
    includeFontPadding: false,
    color: isDark ? colors.palette.white : colors.palette.black00,
  },
  FooterContainer: {
    flexDirection: 'row',
    height: 32,
    marginTop: 14,
    alignItems: 'center',
    borderBottomRightRadius: 8,
    borderBottomLeftRadius: 8,
    backgroundColor: isDark ? colors.palette.black27 : colors.palette.greyF5,
  },
  CalendarIcon: { width: 12, height: 14, marginLeft: 16, marginRight: 10 },
  Date: {
    fontSize: 11,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
  }
})
