import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@baazi-games/rn-utils-device'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  ModalContainer: {
    justifyContent: 'flex-end'
  } as ViewStyle,

  DraggerContainer: {
    alignItems: 'center'
  } as ViewStyle,

  DraggerIcon: {
    paddingVertical: 8
  } as ViewStyle,

  ScrollViewContainer: {
    minHeight: Device.screenHeight/3,
    maxHeight: Device.screenHeight - 250
  } as ViewStyle,

  HeaderContainer: {
    flexDirection: 'row', 
    paddingHorizontal: 16, 
    paddingTop: 10,
    alignItems: 'center'
  } as ViewStyle,

  HeaderIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F4F9FD',
    width: 48,
    height: 48,
    borderRadius: 11
  } as ViewStyle,

  FlexDirectionRow: {
    flexDirection: 'row'
  } as ViewStyle,

  WithdrawalAmountContainer: {
    marginHorizontal: 16
  } as ViewStyle,

  SelectAccountText: {
    color: colors.palette.black212, 
    // fontWeight: '500', 
    fontFamily: fonts.medium,
    fontSize: 16
  } as TextStyle,

  UpiContainer: {
    paddingHorizontal: 16, 
    paddingTop: 16,
    paddingBottom: 20
  } as ViewStyle,

  UpiBankContainer: {
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(32, 142, 247, 0.20)', 
    backgroundColor: "#F4F9FD", 
    marginTop: 16
  } as ViewStyle,

  UpiMainRow: {
    flexDirection: 'row', 
    justifyContent: 'space-between'
  } as ViewStyle,

  UpiTextIconRow: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  UpiText: {
    color: colors.palette.black212, 
    fontWeight: '400', 
    fontSize: 14
  },

  BankContainer: {
    flexDirection: 'row', 
    paddingHorizontal: 16, 
    paddingBottom: 16, 
    justifyContent: 'space-between',
    paddingTop: 20
  } as ViewStyle,

  UncheckedIcon: {
    fontSize: 24, 
    color: colors.palette.grey999,
    marginRight: 16
  } as ViewStyle,

  CheckedIcon: {
    fontSize: 24, 
    color: colors.palette.blueF7,
    marginRight: 16
  } as ViewStyle,

  BankDetailsContainer: {
    maxWidth: '80%'
  } as ViewStyle,

  TitleText: {
    color: colors.palette.black212, 
    // fontWeight: '400',
    fontFamily: fonts.regular, 
    fontSize: 14
  } as TextStyle,

  SubtitleText: {
    color: colors.palette.black212, 
    // fontWeight: '500', 
    fontFamily: fonts.medium, 
    fontSize: 14
  } as TextStyle,

  AddBankAccount: {
    // fontWeight: '500', 
    fontFamily: fonts.medium, 
    fontSize: 14, 
    color: colors.palette.blueF7
  } as TextStyle,

  AddBankNote: {
    marginRight: 53,
    // fontWeight: '400',
    fontFamily: fonts.regular, 
    fontSize: 12,
    color: colors.palette.black212
  } as TextStyle,

  ButtonsBetweenMargin: {
    marginLeft: 20
  } as ViewStyle,

  ButtonContainer: {
    height: 44,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
    // marginBottom: 33
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 16,
    marginHorizontal: 44
  } as TextStyle,

  EditButton: {
    color: colors.palette.blueF7, 
    fontSize: 14, 
    fontFamily: fonts.regular, 
    // fontWeight: '400', 
    marginRight: 4
  } as ViewStyle,

  SeparatorView: {
    backgroundColor: 'rgba(0, 0, 0, 0.20)',
    height: 1,
    // borderRadius: 2,
    marginVertical: 20
  } as ViewStyle,

  BankUpiSeparator: {
    backgroundColor: colors.palette.greyDB,
    height: 1,
  } as ViewStyle,

  SeparatorView3: {
    backgroundColor: 'rgba(0, 0, 0, 0.20)',
    height: 1,
    // borderRadius: 2,
    marginVertical: 16
  } as ViewStyle,

  BankErrorContainer: {
    flexDirection: 'row', 
    backgroundColor: 'rgba(213, 54, 73, 0.14)',
    paddingHorizontal: 15, 
    paddingVertical: 10,
    alignItems: 'center'
  } as ViewStyle,

  BankErrorText: {
    fontSize: 12, 
    // fontWeight: '400', 
    fontFamily: fonts.regular, 
    marginLeft: 13, 
    width: '90%'
  } as TextStyle,

  WithdrawalBreakupContainer: {
    paddingHorizontal: 16, 
    paddingVertical: 20
  } as ViewStyle,

  NetPayAmount: {
    fontSize: 16,
    fontFamily: fonts.medium,
    // fontWeight: '500',
    // lineHeight: 17,
    color: isDark ? colors.palette.white : colors.palette.black212
  } as TextStyle,

  NetPayAmountValue: {
    fontSize: 14,
    fontFamily: fonts.bold,
    // fontWeight: '700',
    // lineHeight: 17,
    color: isDark ? colors.palette.white : colors.palette.blue67,
    marginTop: 4
  } as TextStyle,

  ModalIconContainer: {
    zIndex: 1,
    position: 'absolute',
    right: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ModalIcon: {
    height: 76,
    width: 76,
  },

  WithdrawTitleContainer: {
    backgroundColor: isDark ? colors.palette.black1C : colors.palette.white,
    // flex: 1,
    // marginHorizontal: 16,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    // paddingHorizontal: 20,
    // marginTop: 38,
    // minHeight: 480 - 38,
    // height: 100,
    // paddingTop: 54,
    // justifyContent: 'flex-end',
    // position: 'absolute',
    // bottom: 0,
    justifyContent: 'space-between',
    paddingBottom: 10
  } as ViewStyle,

  WithdrawTitle: {
    fontSize: 20,
    lineHeight: 24,
    fontFamily: fonts.medium,
    textAlign: 'center',
    color: isDark ? colors.palette.white : colors.palette.black
  } as TextStyle,

  WithdrawSubText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    // fontWeight: '500',
    color: isDark ? colors.palette.white : colors.palette.grey909,
    // marginTop: 45
  } as TextStyle,

  WithdrawAmount: {
    fontFamily: fonts.bold,
    fontSize: 24,
    // fontWeight: '700',
    color: isDark ? colors.palette.white : colors.palette.blue67,
    // marginTop: 10
  } as TextStyle,

  RupeeText: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: isDark ? colors.palette.white : colors.palette.black,
  } as TextStyle,

  WithdrawBreakupDetailsContainer: {
    borderRadius: 16,
    backgroundColor: colors.palette.greyF2,
    paddingHorizontal: 16,
    paddingVertical: 24,
    marginTop: 16
  } as ViewStyle,

  WithdrawalBreakupHeader: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center'
  } as ViewStyle,

  Footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 6,
    height: 60
  } as ViewStyle,

  BreakupRowContainer: {
    // marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  UPISuggestionView: {
    backgroundColor: 'rgba(32, 142, 247, 0.10)',
    // borderWidth: 1,
    borderRadius: 8,
    // borderColor: colors.palette.blueF7,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8
  } as ViewStyle,

  UPISuggestionSelectedView: {
    backgroundColor: 'rgba(32, 142, 247, 0.20)',
    borderWidth: 1,
    borderRadius: 8,
    borderColor: colors.palette.blueF7,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8
  } as ViewStyle,

  BreakupTitle: {
    fontFamily: fonts.medium,
    color: isDark ? colors.palette.white : colors.palette.black212,
    // fontWeight: '500',
    fontSize: 14
  } as TextStyle,

  NetWithdrawnAmount: {
    fontFamily: fonts.bold
  },

  BreakupValue: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: isDark ? colors.palette.white : colors.palette.black
  } as TextStyle,

  BreakupDescription: {
    width: '75%',
    fontFamily: fonts.medium,
    fontSize: 12,
    color: isDark ? colors.palette.grey79 : colors.palette.gre7A7,
    // fontWeight: '500',
    marginTop: 8
  } as TextStyle,

  BreakupNote: {
    width: '75%',
    fontFamily: fonts.medium,
    fontSize: 12,
    color: isDark ? colors.palette.red : colors.palette.redA80,
    // fontWeight: '500',
    opacity: 0.6,
    marginTop: 8
  } as TextStyle,

  NetAmountContainer: {
    // flexDirection: 'row',
    justifyContent: 'center',
    // alignItems: 'center',
    // marginBottom: 21,
  } as ViewStyle,

  CancelIcon: {
    width: 14,
    height: 14,
    tintColor: colors.palette.greyC9
  },

  CloseIconContainer: {
    position: 'absolute',
    bottom: 10,
    right: 32,
    zIndex: 9,
  },

  VerifyButtonContainer: {
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.palette.blueF7,
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginLeft: 8,
    minWidth: 86
  },
})
