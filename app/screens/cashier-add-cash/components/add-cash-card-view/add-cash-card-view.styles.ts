import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { BIG_BUTTON_BORDER_RADIUS, BIG_BUTTON_HEIGHT, fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  AmountDetailsContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white15 : colors.palette.greyE5,
    marginHorizontal: 16,
    backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
    paddingHorizontal: 16,
    paddingTop: 10,
    marginTop: 14
  },

  TriangleContainer: {
    position: 'absolute',
    left: 35,
    top: -7,
    width: 14,
    height: 7
  },

  Triangle: {
    width: 14,
    height: 7,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderBottomWidth: 7,
    borderRightColor: colors.palette.transparent,
    borderLeftColor: colors.palette.transparent,
    borderBottomColor: isDark ? colors.palette.gray3F : colors.palette.greyE5
  },

  TriangleError: {
    borderBottomColor: isDark ? colors.palette.brown64 : colors.palette.orangeFDC
  },

  TriangleInside: {
    width: 14,
    height: 7,
    zIndex: 1,
    backgroundColor: colors.palette.transparent,
    borderStyle: 'solid',
    borderLeftWidth: 7,
    borderRightWidth: 7,
    borderBottomWidth: 7,
    borderRightColor: colors.palette.transparent,
    borderLeftColor: colors.palette.transparent,
    borderBottomColor: isDark ? colors.palette.grey81C : colors.palette.white,
    marginTop: -5
  },

  TriangleInsideError: {
    borderBottomColor: isDark ? colors.palette.red2b : colors.palette.orangeF7
  },

  AmountAddedText: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 12,
    marginRight: 4
  },

  ChevronIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyED,
    height: 16,
    width: 16,
    borderRadius: 4
  },

  ChevronDownIcon: {
    transform: [{ rotate: '-90deg' }]
  },

  ChevronUpIcon: {
    transform: [{ rotate: '90deg' }]
  },

  Amount: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 14,
    fontFamily: fonts.medium
  },

  ErrorContainer: {
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between'
  },

  ErrorHeading: {
    color: isDark ? colors.palette.redFFF : colors.palette.black212,
    fontSize: 12
  },

  BoldText: {
    fontFamily: fonts.semibold
  },

  ErrorSubHeading: {
    color: isDark ? colors.palette.white : colors.palette.black212,
    fontSize: 12,
    fontFamily: fonts.medium
  },

  ErrorActionText: {
    color: colors.palette.blueF7,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginRight: 2,
    textAlign: 'center',
    marginLeft: 4
  },

  ErrorBorderColor: {
    borderColor: isDark ? colors.palette.brown64 : colors.palette.orangeFDC
  },

  ErrorBackground: {
    borderColor: isDark ? colors.palette.brown64 : colors.palette.orangeFDC,
    backgroundColor: isDark ? colors.palette.red2b : colors.palette.orangeF7
  },

  DepositBreakupContainer: {
    marginHorizontal: -16
  },
  Flex: {
    flex: 1
  },

  Row: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  RightIcon: {
    transform: [{ rotate: '90deg' }]
  },

  WithdrawalInputBoxContainer: {
    borderWidth: 1,
    borderColor: isDark ? colors.palette.transparent : colors.palette.blue733,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blue733,
    borderRadius: 16,
    paddingVertical: 19
  } as ViewStyle,

  WithdrawInputContainer: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingHorizontal: 5
  } as ViewStyle,

  WithdrawInput: {
    backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white15 : colors.palette.blue733,
    padding: 14,
    borderRadius: 8,
    marginVertical: 0,
    marginTop: 0
  } as ViewStyle,

  InputErrorBorder: {
    borderColor: colors.palette.orange249
  },

  InputStyle: {
    fontSize: 20,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black212
  } as TextStyle,

  InputRupeeIconStyle: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black212
  },

  PlaceHolderRupeeIconStyle: {
    fontSize: 18,
    color: colors.palette.grey909
  },

  placeHolderStyle: {
    fontSize: 20,
    color: colors.palette.grey909
  } as TextStyle,

  CouponAppliedContainerStyle: {
    position: 'absolute',
    right: 0,
    backgroundColor: colors.palette.white
  },

  CouponAppliedContainer: {
    paddingHorizontal: 10,
    backgroundColor: isDark ? colors.palette.green113 : colors.palette.greenF2,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: isDark ? colors.palette.green34 : colors.palette.green22,
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center'
  },

  CouponAppliedCrossError: {
    backgroundColor: colors.palette.redD5
  },

  CouponAppliedErrorContainer: {
    borderColor: colors.palette.redD5,
    backgroundColor: colors.palette.orange169
  },

  CouponApplied: {
    color: colors.palette.green4E,
    fontSize: 12,
    fontFamily: fonts.medium,
    marginVertical: 10
  } as TextStyle,

  CouponAppliedError: {
    color: isDark ? colors.palette.white : colors.palette.black212
  } as TextStyle,

  AppliedCodeErrorText: {
    color: colors.palette.redD5,
    fontSize: 12,
    marginHorizontal: 16,
    marginTop: 8
  },

  CouponRemoveIconContainer: {
    width: 14,
    height: 14,
    borderRadius: 14,
    backgroundColor: colors.inverseWhiteBlackColor,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 10
  },

  ProceedButton: {
    padding: 12,
    marginHorizontal: 16,
    borderRadius: 8,
    backgroundColor: colors.palette.blueF7,
    marginTop: 16
  } as ViewStyle,

  ProceedButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  } as TextStyle,

  DisabledProceedButton: {
    borderRadius: 8,
    backgroundColor: isDark ? colors.palette.black80 : colors.palette.greyA6A
  } as ViewStyle,

  DisabledProceedButtonText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 16
  } as TextStyle,

  Divider: {
    padding: 0.4,
    backgroundColor: isDark ? colors.palette.white15 : colors.palette.white
  } as ViewStyle,

  AddDefaultMoneyContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    flexWrap: 'wrap',
    marginHorizontal: 15
  } as ViewStyle,

  AddDefaultMoneyView: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: Device.horizontalScale(96),
    borderRadius: 8,
    borderColor: isDark ? colors.palette.whiteO1 : colors.palette.black10,
    borderWidth: 1,
    backgroundColor: isDark ? colors.palette.grey81C : colors.palette.white
  } as ViewStyle,

  AddDefaultMoneyText: {
    color: colors.palette.gre7A7,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 20
  } as TextStyle,

  AddCashText: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 19
  } as TextStyle,

  AddCashButton: {
    height: BIG_BUTTON_HEIGHT,
    backgroundColor: colors.palette.green04,
    borderRadius: BIG_BUTTON_BORDER_RADIUS,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10
  } as ViewStyle,

  DescriptiveText: {
    color: isDark ? colors.palette.black80 : colors.palette.greyA6A,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
    marginTop: 8
  } as TextStyle,

  DescriptionCardContainer: {
    marginLeft: 10
  } as ViewStyle,

  DescriptiveRedText: {
    color: isDark ? colors.palette.greyA6A : colors.palette.black212,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    textAlign: 'center',
    textDecorationLine: 'underline'
  } as TextStyle,
  PokerBreakOpacity: {
    opacity: 0.4
  },
  PokerBreakBackgroundColor: {
    backgroundColor: colors.palette.blue210,
    borderColor: colors.palette.blue210
  },
  Opacity1: {
    opacity: 1
  },

  BirthdayCap: {
    width: 56,
    height: 47,
    position: 'absolute',
    top: -22,
    right: -7,
    transform: [{rotateY: '180deg'}]
  }

})
