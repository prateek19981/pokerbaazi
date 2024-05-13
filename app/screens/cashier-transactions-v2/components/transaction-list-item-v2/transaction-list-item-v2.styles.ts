import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.palette.greyE9E,
    backgroundColor: colors.palette.white,
    shadowColor: colors.shadowColor,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  DetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
    marginHorizontal: 16
  },
  Heading: {
    flex: 1,
    marginHorizontal: 8
  },
  AmountDetails: {
    alignItems: 'flex-end'
  },
  WithdrawBankDetailsContainer: {
    backgroundColor: colors.palette.greyF2,
    paddingHorizontal: 16,
    alignItems: 'center',
    paddingVertical: 5,
    borderRadius: 4,
    marginHorizontal: 16,
    marginBottom: 16
  },
  BankDetailsContainer: {
    backgroundColor: colors.palette.grayF9,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 5,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8
  },
  TextAlignCenter: {
    textAlign: 'center',
    marginVertical: 8,
  },
  BankDetailSeparator: {
    width: 1,
    height: 24,
    borderRadius: 20,
    backgroundColor: colors.palette.greyE9E,
    marginHorizontal: 5
  },
  BankDetailsSubText: {
    fontSize: 11,
    color: colors.palette.black80,
    flex: 1
  },
  BankDetailsSubTextRight: {
    fontSize: 11,
    color: colors.palette.black80,
    flex: 1,
    textAlign: 'right'
  },
  HeadingText: {
    color: colors.palette.black212
  },
  TransactionTimeText: {
    marginTop: 8,
    fontSize: 11,
    color: colors.palette.grey909
  },
  AmountText: {
    fontSize: 18,
    color: colors.palette.black212,
    fontFamily: fonts.semibold
  },
  ProcessingFeeText: {
    color: colors.palette.black80,
    fontSize: 11
  },
  FontMedium: {
    fontFamily: fonts.medium
  },
  FailedTextContainer: {
    backgroundColor: colors.palette.pink252,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  FailedText: {
    color: colors.palette.grey373,
    fontSize: 12,
    lineHeight: 18,
    flex: 1
  },

  ResolutionTimeContainer: {
    backgroundColor: colors.palette.orange248,
    paddingHorizontal: 16,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  RevertButtonContainer: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    alignItems: 'center',
    padding: 10
  },

  RevertContainerWithNoTimer: {
    borderTopWidth: 0.5,
    borderTopColor: colors.palette.greyE9E,
  },

  RevertButton: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  RevertText: {
    color: colors.palette.blue67,
    fontFamily: fonts.medium,
    marginLeft: 8
  },

  Timer: {
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.redF27,
    backgroundColor: colors.palette.redFFF,
    // paddingHorizontal: 12,
    paddingVertical: 5,
    marginLeft: 16,
    // width: 69,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 13
  },

  TimerText: {
    color: colors.palette.redF27,
    fontSize: 12
  },

  DottedLine: {
    color: colors.palette.greyD0,
    // fontSize: 20,
    marginTop: -7,
    opacity: 0.5
  },

  FooterContainer: {
    flexDirection: 'row',
    // borderTopWidth: 1,
    // borderColor: isDark ? colors.palette.black27 : colors.palette.greyEB,
    justifyContent: 'space-between',
    // alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 16
  } as ViewStyle,

  ColumnContainer: {
    flex: 1,
    justifyContent: 'flex-end'
  } as ViewStyle,

  DeductionTitle: {
    fontSize: 12,
    color: colors.palette.greyFC,
    marginTop: 5
  } as TextStyle,

  DeductionValue: {
    fontSize: 14,
    color: colors.palette.grey373,
    fontFamily: fonts.medium
  } as TextStyle,

  FreeText: {
    color: colors.palette.green4E,
    fontFamily: fonts.medium
  },

  FeeRefunded: {
    textDecorationLine: 'line-through',
    fontFamily: fonts.regular,
    color: colors.palette.greyBDB
  },

  AmountCreditContainer: {
    // borderLeftWidth: 1,
    // borderColor: colors.palette.greyD3D,
    flex: 1,
    paddingLeft: 16,
    alignItems: 'center',
    justifyContent: 'flex-end'
  } as TextStyle,

  AmountDetailSeparator: {
    borderLeftWidth: 1,
    borderColor: colors.palette.greyD3D,
  } as TextStyle,

  LBItemContainer: {
    paddingTop: 17,
    paddingBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    justifyContent: 'space-between'
  },

  LBBlindsIcon: {
    width: 14,
    height: 14
  },

  Flex1: {
    flex: 1
  },

  RowCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1
  },

  JustifyRight: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 8
  },

  LBTitle: {
    textTransform: 'capitalize',
    marginLeft: 4,
    color: colors.palette.black212,
    fontSize: 12,
    marginRight: 8
  },

  LBDate: {
    color: colors.palette.grey909,
    fontSize: 10
  },

  MarginTop: {
    marginTop: -7
  },

  StopWatchIconContainer: {
    backgroundColor: colors.palette.blue427,
    alignItems: 'center',
    justifyContent: 'center',
    height: 20,
    width: 20,
    borderRadius: 10,
    marginRight: 4
  },

  MarginTopLeaderboard: {
    marginTop: -11
  },

  DepositTimerBackground: {
    position: 'absolute',
    top: -1,
    right: -3,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingBottom: 8,
    paddingTop: 2
  },
  DepositTimer: {
    fontSize: 10,
    color: colors.palette.redF27
  },

  InstantWithdrawTagContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    overflow: 'hidden',
  },

  InstantWithdrawBackground: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  InstantWithdrawText: {
    fontSize: 10,
    color: colors.palette.black141,
    fontFamily: fonts.medium,
    paddingLeft: 22,
    paddingRight: 8,
    paddingVertical: 4
  },

  DepositCodeBackground: {
    position: 'absolute',
    top: -1,
    left: -3,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 4,
    paddingRight: 10,
    paddingBottom: 8,
    paddingTop: 1
  },
  DepositCode: {
    fontSize: 10,
    color: colors.palette.white,
    fontFamily: fonts.medium,
    marginLeft: 4
  },
  PaddingGap: {
    paddingTop: 7
  },

  GameBlindsIcon: {
    width: 16,
    height: 16,
    marginLeft: 8,
    marginRight: 3
  },

  GameBlinds: {
    color: colors.palette.black212,
    fontSize: 10
  },

  GameDottedLine: {
    color: colors.palette.greyD0,
    // fontSize: 20,
    marginTop: -7,
    marginHorizontal: 16
  },
  WithdrawFeeRefundContainer: {
    backgroundColor: colors.palette.greenED,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7
  },
  WithdrawRefundText: {
    color: colors.palette.grey373,
    fontSize: 12,
    flex: 1
  },
  InstantWithdrawMessageContainer: {
    backgroundColor: colors.palette.orange248,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomLeftRadius: 7,
    borderBottomRightRadius: 7,
    flexDirection: 'row',
    alignItems: 'center'
  },
  GameTypeBadge: {
    minWidth: 64,
    height: 20,
    position: 'absolute',
    top: -10,
    left: 14,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  GameTypeBadgeSuperHoldem: {
    minWidth: 84,
  } as ViewStyle,

  GameTypeBadgeText: {
    lineHeight: 15,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.medium,
    textTransform: 'uppercase'
  } as TextStyle,

  GameBadgeMargin: {
    marginVertical: 14
  },

  RewardContainer: {
    borderWidth: 1,
    borderColor: colors.palette.brown7C,
    backgroundColor: colors.palette.whiteCF9
  },
  SlideAnimation: {
    width: 15,
    height: '120%',
    backgroundColor: colors.palette.orange00,
    opacity: 0.04,
    transform: [{ rotateZ: '-160deg' }, { translateX: 22 }],
    marginHorizontal: 5
  },
  EmptySlideAnimation: {
    width: 15,
    height: '120%',
    backgroundColor: colors.palette.orange00,
    opacity: 0.04,
    transform: [{ rotateZ: '-160deg' }, { translateX: 22 }],
    marginHorizontal: 5
  },

  EmptySlideAnimationContainer: {
    overflow: 'hidden',
    height: '100%',
    position: 'absolute',
    width: '100%',
    backgroundColor: colors.palette.white
  },

  SlideAnimationContainer: {
    overflow: 'hidden',
    height: '100%',
    position: 'absolute',
    width: '100%'
  },

  TournamentRankBadge: {
    position: 'absolute',
    top: -10,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center'
  },

  LineThrough: {
    textDecorationLine: 'line-through'
  },

  RevertedIconContainer: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    borderRadius: 8,
    overflow: 'hidden'
  },

  RevertedImage: {
    width: 135,
    height: 103
  },

  RevertedBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.white,
    opacity: 0.4
  },

  BlurBackground: {
    position: 'absolute',
    height: '100%',
    width: '100%',
    borderRadius: 8,
    overflow: 'hidden'
  },

  BlurView: {
    width: '100%',
    height: '100%'
  },

  RevertedNormalView: {
    backgroundColor: colors.bottomTabNavigatorBackgroundColor,
    width: '100%',
    height: '100%',
    opacity: 0.80
  },

  WithdrawRevertedGap: {
    marginTop: -16
  },

  WithdrawRevertAnimationVisibility: {
    opacity: 0
  },

  ConfettiLottieContainer: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden'
  } as ViewStyle,

  ConfettiLottie: {
    width: '100%',
    height: '100%',
    transform: [{ scale: 1.7 }, { translateY: -30 }],
  },

  TdsText: {
    color: colors.palette.black80,
    fontSize: 10,
    flex: 1,
    lineHeight: 15
  },
  TdsApplicable: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: "center",
    backgroundColor: colors.palette.white,
    paddingVertical: 8,
    marginHorizontal: 16,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderColor: colors.palette.greyE9E,
    borderWidth: 1,
    marginBottom: 12,
  },
  TdsApplicableIcon: {
    marginRight: 4,
  },
  OfcRewardsStakeText: {
    lineHeight: 15,
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 10,
    fontFamily: fonts.regular,
    textTransform: 'uppercase'
  },

  StakeContainer: {
    backgroundColor: colors.palette.green2D,
    position: 'absolute',
    left: 14,
    top: -10,
    borderRadius: 2,
    overflow: 'hidden',
    elevation: 1000,
    paddingVertical: 2,
    paddingHorizontal: 11
  },

  DashContainer: {
    flexDirection: 'row',
    overflow: 'hidden'
  } as ViewStyle,

  Dash: {
    height: 1,
    width: 5,
    backgroundColor: colors.palette.greyD0,
    marginRight: 3
  } as ViewStyle,

  OfcBlindsIcon: {
    width: 16,
    height: 16
  },

  OfcBlindsText: {
    fontSize: 12,
    color: colors.palette.black212,
    marginLeft: 4,
    letterSpacing: 0.06,
    textTransform: 'capitalize'
  },

  OfcDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 14,
    paddingTop: 16,
    marginHorizontal: 16
  }
})
