import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { CustomImageStyle, HEADER_HEIGHT } from '@components'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({

  Container: {
    flex: 1,
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  ContentContainer: {
    flex: 1,
  } as ViewStyle,

  BottomSheetListContentContainerStyle: {
    justifyContent: 'flex-start',
    paddingBottom: 100,
  } as ViewStyle,

  HandleIndicatorStyle: {
    backgroundColor: colors.inverseBlackWhiteColor
  } as ViewStyle,

  HeaderContainer: {
    backgroundColor: colors.headerColor,
  } as ViewStyle,

  OtherBalanceCardView: {
    paddingHorizontal: 10,
    justifyContent: 'center',
    backgroundColor: colors.cardViewBackgroundColor,
    marginHorizontal: 15,
    borderRadius: 12,
    marginVertical: 16,
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8
  } as ViewStyle,

  BonusCardView: {
    paddingHorizontal: 10,
    justifyContent: 'center',
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.blueD6,
    marginHorizontal: 15,
    marginVertical: 8,
    borderRadius: 12,
  } as ViewStyle,

  RightComponent: {
    width: 85,
    height: 25,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white : colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
  },

  RightComponentText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: isDark ? colors.palette.white : colors.palette.white,
  },

  CardViewContentContainer: {
    width: '100%',
  },

  CardViewContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  LeftColumn: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  FieldTextContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  PaddingBottom: {
    height: 100,
  } as ViewStyle,

  CancelKYCButton: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    borderWidth: isDark ? 0 : 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelKYCText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue67
  } as TextStyle,

  SectionHeader: {
    flexDirection: 'row',
    height: 22,
    marginTop: 24,
    marginBottom: 8,
    marginHorizontal: 15,
  } as ViewStyle,

  FooterImage: {
    width: 222,
    height: 47,
    alignSelf: 'center',
    marginVertical: 50,
  } as CustomImageStyle,

  ImageContainer: {
    position: 'relative',
    top: -20,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start'
  } as ViewStyle,

  BorderTop: {
    borderColor: colors.palette.black267,
    borderTopWidth: 0.5
  },

  PaginationStyle: {
    marginBottom: 6
  } as ViewStyle,

  BlueBG: {
    backgroundColor: colors.palette.blue67
  } as ViewStyle,

  TotalBalance: {
    fontSize: 28,
    fontFamily: fonts.semibold,
    color: colors.palette.white,
  } as TextStyle,

  Transactions: {
    fontSize: 14,
    fontFamily: fonts.regular,
    textAlign: 'right',
    color: colors.palette.white
  } as TextStyle,

  TransactionContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  BalanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16,
  } as ViewStyle,

  BalanceCard: {
    backgroundColor: colors.palette.blue67,
    marginHorizontal: 16,
    borderColor: colors.palette.purple50,
    borderWidth: 0.2,
    borderRadius: 22,
    marginBottom: 16,
  } as ViewStyle,

  BalanceSubContainer: {
    paddingHorizontal: 16
  } as ViewStyle,

  DepositContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    marginBottom: 5
  } as ViewStyle,

  Divider: {
    height: 1,
    width: '100%',
    resizeMode: 'stretch',
  } as ImageStyle,

  WithdrawContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 15,
    marginBottom: 5
  } as ViewStyle,

  UnusedAmount: {
    fontSize: 18,
    fontFamily: fonts.medium,
    color: colors.palette.white,
    lineHeight: 20
  } as TextStyle,
  DecimalCommaText: {
    fontSize: 10,
    color: colors.inverseWhiteBlackColor,
    height: '100%',
  } as TextStyle,
  InfoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2
  } as ViewStyle,

  Desc: {
    color: colors.palette.greyD3D,
    fontSize: 14,
    marginRight: 4
  } as TextStyle,

  DepositButton: {
    backgroundColor: colors.palette.blueF7,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: 8,
    height: 40,
    width: 127
  } as ViewStyle,

  WithdrawButton: {
    backgroundColor: colors.palette.green036,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    borderRadius: 8,
    height: 40,
    width: 127
  } as ViewStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 14,
    fontFamily: fonts.medium,
    marginLeft: 4
  } as TextStyle,

  RewardsContainer: {
    backgroundColor: colors.palette.blue031,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    marginBottom: 1,
  } as ViewStyle,

  LeftRewards: {
    flexDirection: 'row',
    alignItems: 'center',
  } as ViewStyle,

  GiftImageContainer: {
    marginRight: 15
  } as ViewStyle,

  GiftImage: {
    margin: 5,
    height: 36,
    width: 32,
  } as ImageStyle,

  StarBlink: {
    position: 'absolute',
    top: -2,
    left: -3,
    height: 20,
    width: 20
  },

  StarBlinkLeft: {
    position: 'absolute',
    left: 4,
    bottom: -1,
    height: 20,
    width: 20
  },

  StarBlinkRight: {
    position: 'absolute',
    right: -2,
    bottom: 3,
    height: 20,
    width: 20
  },

  CoinAnimation: {
    position: 'absolute',
    height: 125,
    width: 125,
    top: Device.isIOS ? -30 : -45,
    left: -10,
  },

  TransferNow: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  BottomText: {
    color: colors.palette.greyD3D,
    fontSize: 11,
    fontFamily: fonts.regular,
    textAlign: 'center',
  } as TextStyle,

  BottomBG: {
    paddingVertical: 4,
    backgroundColor: colors.palette.blue07,
    borderRadius: 12,
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Rewards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Flex: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  Header: {
    height: HEADER_HEIGHT,
    flexDirection: 'row',
    paddingTop: Device.statusBarHeight,
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20
  } as ViewStyle,

  HeaderIcon: {
    marginRight: 4
  },

  HeaderTitle: {
    fontSize: 20,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    textAlign: 'center',
    flex: 0
  } as TextStyle,

  TransferButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    height: 32,
    width: 109,
    borderWidth: 1,
    borderColor: colors.palette.white,
  } as ViewStyle,

  DisabledButton: {
    opacity: 0.6
  } as ViewStyle,

  TransferButtonSuccessBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    backgroundColor: colors.palette.green036
  } as ViewStyle,

  TransferButtonSuccessImage: {
    height: 25,
    width: 25
  },

  RewardsLoader: {
    height: 100,
  } as ViewStyle,

  RewardsSuccess: {
    height: 30,
  } as ViewStyle,

  TDSAlertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 5,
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

  ButtonTextContainer: {
    marginLeft: 20,
    justifyContent: 'center',
    flex: 1,
  },

  CardIconOffset: {
    height: 48,
    width: 48,
  },

  OtherGreyStaticText: {
    color: colors.customButtonTextColor,
    fontSize: 14,
    lineHeight: 17,
    fontFamily: fonts.regular,
    marginBottom: 2,
  } as TextStyle,

  OtherGreySubText: {
    color: colors.palette.grey646,
    fontSize: 10,
    lineHeight: 12,
    fontFamily: fonts.regular,
  } as TextStyle,
})
