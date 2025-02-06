import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  CancelKYCButton: {
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.white,
    borderWidth: isDark ? 0 : 2,
    borderColor: colors.palette.blue67
  } as ViewStyle,

  CancelKYCText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.blue67
  } as TextStyle,

  TotalBalance: {
    fontSize: 28,
    fontFamily: fonts.semibold,
    color: colors.palette.white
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
    flexDirection: 'row'
  } as ViewStyle,

  BalanceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 16
  } as ViewStyle,

  BalanceCard: {
    backgroundColor: colors.palette.blue67,
    marginHorizontal: 16,
    borderColor: colors.palette.purple50,
    borderWidth: 0.2,
    borderRadius: 22,
    marginBottom: 16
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
    resizeMode: 'stretch'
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
    height: '100%'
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
    width: 127,
    zIndex: 5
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

  BirthdayCap: {
    position: 'absolute',
    top: -24,
    left: -20,
    width: 44,
    height: 44,
    zIndex: 10
  },

  CapEclipse: {
    width: 25,
    height: 19,
    position: 'absolute',
    top: -4,
    left: -4,
    zIndex: 1
  },

  BirthdayGiftText: {
    fontSize: 8,
    color: colors.palette.white,
    lineHeight: 12,
    position: 'absolute',
    top: -14,
    left: 27
  },

  RewardsContainer: {
    backgroundColor: colors.palette.blue031,
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    marginBottom: 1
  } as ViewStyle,

  LeftRewards: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  GiftImageContainer: {
    marginRight: 15
  } as ViewStyle,

  GiftImage: {
    margin: 5,
    height: 36,
    width: 32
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
    top: -90,
    left: -35
  },

  TransferNow: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.regular
  } as TextStyle,

  BottomText: {
    color: colors.palette.greyD3D,
    fontSize: 11,
    fontFamily: fonts.regular,
    textAlign: 'center'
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

  TransferButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    height: 32,
    width: 109,
    borderWidth: 1,
    borderColor: colors.palette.white
  } as ViewStyle,

  DisabledButton: {
    opacity: 0.6
  } as ViewStyle,

  RewardsLoader: {
    height: 100,
    width: '100%'
  } as ViewStyle
})
