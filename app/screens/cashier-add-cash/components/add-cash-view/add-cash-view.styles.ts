import { Device } from '@baazi-games/rn-utils-device'
import { CustomImageStyle } from '@components'
import { fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FullWidthOffer: {
    width: Device.screenWidth - 50
  },

  NonFullWidthOffer: {
    width: Device.screenWidth - 50
  },

  FlexDirectionRow: {
    flexDirection: 'row'
  },

  CompleteKycContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.green195 : colors.palette.greenEA,
    paddingVertical: 2,
    paddingHorizontal: 16
  },

  CompleteKycInfo: {
    flex: 1,
    marginHorizontal: 12
  },

  NudgeHeading: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.medium
  },

  NudgeSubHeading: {
    color: isDark ? colors.palette.greyA6A : colors.palette.gre7A7,
    fontSize: 10,
  },

  DepositLimitContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.red118 : colors.palette.yellowE6,
    paddingVertical: 10,
    paddingHorizontal: 16
  },

  RupeeEllipseIcon: {
    position: 'absolute',
    left: 22
  },

  UpiDisclaimer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: isDark ? colors.palette.black212 : colors.palette.greyF2,
    paddingVertical: 9,
    paddingHorizontal: 16
  },

  UpiDisclaimerText: {
    color: isDark ? colors.palette.white : colors.palette.black00,
    fontSize: 12
  },

  DepositBreakupContainer: {
    marginHorizontal: -16,
  },

  TDSAlertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.palette.red242,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: colors.cardViewBackgroundColor
  },

  TDSNudgeAmount: {
    color: colors.palette.redF27,
    fontFamily: fonts.medium
  },

  TdsButtonTextContainer: {
    marginLeft: 20,
    justifyContent: 'center',
    flex: 1,
  },

  TdsCardIconOffset: {
    height: 48,
    width: 48,
  },

  TdsOtherGreyStaticText: {
    color: colors.customButtonTextColor,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
    marginBottom: 2,
  } as TextStyle,

  TdsOtherGreySubText: {
    color: colors.palette.grey646,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  RightIcon: {
    transform: [{ rotate: '90deg' }]
  },
  Flex: {
    flex: 1,
  },
  ContentContainer: {
    paddingHorizontal: 16
  } as ViewStyle,

  CashBalanceTitle: {
    flex: 0.5,
    alignItems: 'flex-start',
  } as ViewStyle,

  CashBalanceValue: {
    flex: 0.5,
    alignItems: 'flex-end',
  } as ViewStyle,

  CashBalanceHeader: {
    flexDirection: 'row',
    marginTop: 25,
    marginBottom: 8,
  } as ViewStyle,

  StaticText: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.medium,
  } as TextStyle,

  RupeeText: {
    fontFamily: fonts.regular,
  } as TextStyle,

  BalanceText: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 16,
    fontFamily: fonts.semibold,
  } as TextStyle,

  PaginationStyle: {
    marginBottom: 6
  } as ViewStyle,

  SectionHeader: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-around',
    marginTop: 30
  } as ViewStyle,

  SectionHeaderTextContainer: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  } as ViewStyle,

  SectionMainTitle: {
    color: colors.inverseBlackWhiteColor,
    fontSize: 18,
    fontFamily: fonts.medium,
  } as TextStyle,

  SectionHeaderRedirectionContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginRight: 6,
    marginTop: 4,
  } as ViewStyle,

  SectionRedirectionText: {
    fontSize: 14,
    marginRight: 8,
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  FeaturedCarouselContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  OverflowVisible: {
    overflow: 'visible',
  },

  FeaturedOffersContainer: {
    paddingBottom: 20
  } as ViewStyle,

  GstVideoContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white20 : colors.palette.black10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginTop: 20,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
  } as ViewStyle,

  GstInfoHeadingContainer: {
    marginLeft: 10,
    flex: 1
  },

  GstInfoHeading: {
    color: isDark ? colors.palette.white : colors.palette.blue67,
    fontSize: 14
  },

  GstInfoSubHeading: {
    color: isDark ? colors.palette.greyBDB : colors.palette.grey646,
    fontSize: 10
  },

  ArrowContainer: {
    width: 15,
    height: 20,
    justifyContent: 'center'
  } as ViewStyle,

  Arrow: {
    borderColor: colors.palette.grey646,
    borderTopWidth: 0,
    borderRightWidth: 2,
    borderBottomWidth: 2,
    marginRight: 22,
    padding: 5,
    borderLeftWidth: 0,
    transform: [{ rotate: '-45deg' }],
  } as ViewStyle,

  PaymentMethodsContainer: {
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 40,
  },

  PaySecurelyText: {
    color: isDark ? colors.palette.black80 : colors.palette.greyA7,
    fontSize: 10,
    fontFamily: fonts.medium,
    marginBottom: 8
  },

  FooterImage: {
    width: 222,
    height: 47,
    alignSelf: 'center',
    marginVertical: 40,
  } as CustomImageStyle,
})
