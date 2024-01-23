import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CarouselCard: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.black00 : colors.cardViewBackgroundColor,
    marginHorizontal: 15,
    marginVertical: 10,
    borderRadius: 10,
    borderWidth: 2,
    paddingVertical: 10,
    borderColor: isDark ? colors.palette.grey33 : colors.palette.greyE9E,
  } as ViewStyle,
  CutOffsContainer: {
    position: 'absolute',
    overflow: 'hidden',
    left: '65%',
    padding: 5,
  },
  CutOffContainer: {
    height: 12,
    width: 12,
    justifyContent: 'center',
    alignItems: 'center'
  },
  TranslateTopCutOff: {
    transform: [{ translateY: -9 }]
  },
  TranslateBottomCutOff: {
    transform: [{ translateY: 9 }]
  },
  CutOffBorder: {
    height: 16,
    width: 16,
    borderRadius: 8,
    backgroundColor: isDark ? colors.palette.grey33 : colors.palette.greyE9E,
    position: 'absolute'
  },
  CutOff: {
    height: 12,
    width: 12,
    borderRadius: 6,
    position: 'absolute',
    backgroundColor: colors.screenBackgroundColorHigh
  },
  TopCutOff: {
    top: -2,
  } as ViewStyle,
  BottomCutOff: {
    bottom: -2,
  } as ViewStyle,
  RowContainer: {
    flexDirection: 'row'
  } as ViewStyle,
  CenteredRowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,
  CriteriaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.black81C : colors.palette.whiteF9,
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderRadius: 4,
    alignSelf: 'baseline',
    marginVertical: 5
  } as ViewStyle,
  BonusContainer: {
    backgroundColor: isDark ? colors.palette.black81C : colors.palette.whiteF9,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 4,
    alignSelf: 'baseline',
    marginVertical: 3
  } as ViewStyle,
  TimeContainer: {
    backgroundColor: isDark ? colors.palette.black81C : colors.palette.whiteF9,
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
    alignSelf: 'baseline'
  } as ViewStyle,
  TimeText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    marginHorizontal: 5
  } as TextStyle,
  GameTypeBadge: {
    position: 'absolute',
    top: -10,
    left: -6,
    // zIndex: 2,
    // justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,
  GameTypeBadgeText: {
    position: 'absolute',
    fontSize: 11,
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    marginTop: Device.isAndroid ? 0 : 2
  },
  FeaturedText: {
    lineHeight: 8,
    marginLeft: 25,
    color: colors.palette.greyF2,
    fontSize: 8,
    fontFamily: fonts.medium,
  } as TextStyle,

  Ribbon: {
    position: 'absolute',
    top: 11,
    left: -8,
  } as ViewStyle,

  RibbonLower: {
    height: 5,
    width: 6,
    position: 'absolute',
    bottom: 11,
    left: 9,
    transform: [{ rotate: '13deg' }]
  } as ViewStyle,

  RibbonUpper: {
    height: 36,
    width: 84,
    transform: [{ rotateY: '180deg' }]
  } as ViewStyle,

  ApplyButtonWrapper: {
    flex: 0.35,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'stretch',
    overflow: 'hidden',
    zIndex: 2
  } as ViewStyle,

  ApplyButton: {
    borderColor: colors.palette.lightblue,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 5,
    width: 80,
    height: 30,
    flexDirection: 'row',
    marginTop: 5,
    marginLeft: 3
  } as ViewStyle,

  AppliedButton: {
    backgroundColor: isDark ? colors.palette.black81C : colors.palette.whiteF8F,
    borderWidth: 0,
  },
  AppliedButtonText: {
    color: colors.palette.redD5
  },

  ApplyButtonText: {
    fontSize: 14,
    fontFamily: fonts.medium,
    color: colors.palette.lightblue,
    lineHeight: 20,
  } as TextStyle,
  DateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // paddingHorizontal: 10,
    // paddingVertical: 6,
    marginTop: 2,
    marginBottom: 5,
    // backgroundColor: isDark ? colors.palette.black81C : colors.palette.blueFFF,
    borderColor: isDark ? colors.palette.greyCC : colors.palette.blue67,
    borderRadius: 6,
  } as ViewStyle,
  PromoCodeWrapper: {
    marginBottom: 5,
    padding: 5,
    backgroundColor: isDark ? colors.palette.blue733 : colors.palette.blueFFF,
    borderColor: colors.palette.blue5,
    justifyContent: 'center',
    borderRadius: 4,
    borderWidth: 1,
    borderStyle: 'dashed',
    marginLeft: 3
  } as ViewStyle,

  CodeText: {
    fontSize: 11,
    fontFamily: fonts.medium,
    // letterSpacing: 2,
    color: isDark ? colors.palette.white : colors.palette.blue67,
    // lineHeight: 20,
    textAlign: 'center'
  } as TextStyle,

  MinDepositContainer: {
    flexDirection: 'row',
    marginTop: 6,
    marginBottom: 5
  } as ViewStyle,

  PromoInfoTitleText: {
    color: colors.palette.grey7b,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
    paddingLeft: 5
  } as TextStyle,
  PromoInfoTitleText2: {
    color: colors.palette.grey7b,
    fontSize: 11,
    lineHeight: 12,
    fontFamily: fonts.regular,
    paddingLeft: 5
  } as TextStyle,

  PromoDescriptionContainer: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.palette.greyA2,
    minHeight: 50,
    paddingTop: 5,
    flexDirection: 'row',
  } as ViewStyle,

  PromoTitleText: {
    color: colors.palette.black,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    marginVertical: 8
  } as TextStyle,

  PromoDescriptionText: {
    color: colors.inverseBlackWhiteColor,
    lineHeight: 21,
    fontFamily: fonts.medium,
    marginLeft: 5,
    marginRight: 10,
  } as TextStyle,

  PromoInfoInfoText: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.medium,
    paddingRight: 10,
    marginLeft: 5
  } as TextStyle,
  PromoInfoInfoText2: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 11,
    lineHeight: 12,
    fontFamily: fonts.medium,
    paddingRight: 10,
    marginLeft: 5
  } as TextStyle,

  PromoExpiryText: {
    color: colors.palette.redD5,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  PromoCardBottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.palette.greyA2,
    paddingTop: 5
  } as ViewStyle,

  PromoCardBottomValueContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,
  DashedContainer: {
    position: 'absolute',
    // alignSelf: 'flex-start',
    left: -5,
    // marginVertical: 10,
  },
  DashedText: {
    color: isDark ? colors.palette.white20 : colors.palette.greyE9E,
    fontWeight: '900',
    fontFamily: fonts.medium,
    transform: [{ rotate: '90deg' }],
    marginVertical: -4,
    alignSelf: 'flex-start'
  } as TextStyle,
  FreeBonusContainer: {
    backgroundColor: colors.palette.green65 + '1F',
    borderRadius: 2,
    borderWidth: 1,
    borderLeftWidth: 3,
    borderLeftColor: colors.palette.green65,
    borderColor: colors.palette.green65 + '52',
    alignSelf: 'baseline',
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginVertical: 4,
    marginTop: 8
  },
  FreeTicketContainer: {
    backgroundColor: colors.palette.yellow03 + '52',
    borderRadius: 2,
    borderWidth: 1,
    borderLeftWidth: 3,
    borderLeftColor: colors.palette.yellow03,
    borderColor: colors.palette.yellow03 + '12',
    alignSelf: 'baseline',
    paddingHorizontal: 4,
    paddingVertical: 2,
    marginVertical: 4,
    marginRight: 8,
    marginTop: 8
  },
  FreeBonusText: {
    color: colors.palette.green65,
    fontFamily: fonts.medium,
    fontSize: 9
  },
  FreeTicketText: {
    color: colors.palette.yellow03,
    fontFamily: fonts.medium,
    fontSize: 9
  },
  TicketInfoContainer: {
    flex: 0.65,
    paddingHorizontal: 14,
  },

  ConfettiLottieContainer: {
    position: 'absolute',
    bottom: 0,
    transform: [{ scale: 1.4 }, { translateY: -20 }],
    zIndex: 1,
    width: '100%',
    height: '100%',
  } as ViewStyle,

  ConfettiLottie: {
    width: '100%',
    height: '100%',
  },

  Divider: {
    height: '100%',
    width: 1,
    backgroundColor: isDark ? colors.palette.white20 : colors.palette.black10,
    marginRight: 8
  },
  Flex: {
    flex: 1
  }

})
