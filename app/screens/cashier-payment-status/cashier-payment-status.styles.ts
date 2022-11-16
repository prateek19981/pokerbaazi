import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FullFlex: {
    flexGrow: 1,
    flexBasis: 200
  } as ViewStyle,

  Container: {
    flex: 1,
    alignSelf: 'center',
    marginTop: 12,
  } as ViewStyle,

  OfferContainer: {
    backgroundColor: colors.palette.white,
    flexGrow: 2,
    maxHeight: 500,
    marginBottom: 10
  } as ViewStyle,

  CenterFlex: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: colors.palette.greyDF,
    height: 200
  } as ViewStyle,

  ReferenceCard: {
    justifyContent: 'center',
    alignItems: 'center',
    // alignSelf: 'center',
    paddingTop: 20,
    paddingBottom: 15,
    width: Device.screenWidth - 30,
    marginBottom: 15,
  } as ViewStyle,

  PaymentInfoContainer: {
    width: Device.screenWidth - 30,
    marginBottom: 15,
    paddingHorizontal: 11,
    paddingVertical: 7,
  } as ViewStyle,

  InfoWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
  } as ViewStyle,

  Border: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.palette.greyA2,
  } as ViewStyle,

  Title: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.greyFC,
  } as TextStyle,

  Value: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.black933,
  } as TextStyle,

  IdText: {
    marginTop: 8,
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.blue67,
  } as TextStyle,

  PendingText: {
    marginTop: 3,
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.whiteAD,
    marginHorizontal: 50,
    textAlign: 'center',
  } as TextStyle,

  CustomLottieView: {
    height: Device.horizontalScale(280),
    width: Device.horizontalScale(280),
  } as ViewStyle,

  ButtonWrapper: {
    marginBottom: Device.verticalScale(40),
    marginHorizontal: 30,
  } as ViewStyle,

  SuccessInfoContainer: {
    backgroundColor: colors.palette.white,
    padding: 16,
    paddingTop: 32,
    borderTopWidth: 1,
    borderTopColor: colors.palette.greyD3D
  } as ViewStyle,

  DataFieldWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  StartPlayingButton: {
    height: 35,
    backgroundColor: colors.palette.blue67,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  OfferText: {
    fontFamily: fonts.medium,
    fontSize: 16,
    lineHeight: 19,
    color: colors.palette.black00,
    marginBottom: 24,
  } as TextStyle,

  BonusText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.green65,
  } as TextStyle,

  BonusDefineText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.grey909,
    marginBottom: 30,
    marginTop: 8
  } as ViewStyle,

  TotalText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.grey64,
  } as ViewStyle,

  AmountText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 17,
    color: colors.palette.grey64,
  } as TextStyle,

  StartPlayingText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white,
  } as TextStyle,

  LobbyButton: {
    height: 35,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  LeftSpace: {
    marginLeft: 12,
  } as ViewStyle,

  LobbyButtonText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.blue67,
  } as TextStyle,

  FtdImageContainer: {
    height: Device.horizontalScale(160),
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 24,
  } as ViewStyle,

  FdtTextContainer: {
    justifyContent: 'center',
    marginLeft: 8,
    width: Device.horizontalScale(170),
  } as ViewStyle,

  FtdImage: {
    height: Device.horizontalScale(160),
    width: Device.horizontalScale(160),
  } as ImageStyle,

  FtdButtonContainer: {
    marginBottom: 34,
    flexDirection: 'row',
    marginHorizontal: 16,
  } as ViewStyle,

  FtdCashierButtonText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.blue67,
  } as TextStyle,

  FtdCashierButton: {
    height: 40,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.horizontalScale(128),
  } as ViewStyle,

  FtdPanButtonText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.white,
  } as TextStyle,

  FtdPanButton: {
    height: 40,
    backgroundColor: colors.palette.green22,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    width: Device.horizontalScale(200),
    marginLeft: Device.horizontalScale(8),
  } as ViewStyle,

  VerifyPanTitleText: {
    fontFamily: fonts.medium,
    fontSize: 18,
    color: colors.palette.black00,
    lineHeight: 24,
  } as TextStyle,

  VerifyPanDescText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.grey777,
    lineHeight: 15,
  } as TextStyle,

  BoldText: {
    fontFamily: fonts.medium,
  } as TextStyle,

  CashIconContainer: {
    marginTop: 2,
  } as ViewStyle,

  CashIcon: {
    height: 20,
    width: 20,
  } as ImageStyle,

  InnerContainer: {
    flexDirection: 'row',
    marginTop: 15,
  },

  FaqButton: {
    flex: 1,
    height: 35,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  PaymentStatusButton: {
    flex: 1,
    marginLeft: 12,
    height: 35,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
  },

  DisclaimerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20
  } as ViewStyle,

  NoteContainer: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    marginBottom: 15,
    marginTop: 7,
    backgroundColor: colors.palette.greyEDE,
    borderLeftWidth: 2,
    borderLeftColor: colors.palette.goldFB,
    borderRadius: 2,
    alignItems: 'center',
    paddingVertical: 5,
  } as ViewStyle,

  NoteBold: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.greyD4D,
    paddingHorizontal: 5
  } as TextStyle,

  Note: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: colors.palette.greyD4D,
    marginRight: 15
  } as TextStyle,

  PixelEventContainer: {
    display: 'none'
  },

  TicketDesc: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.black80,
    lineHeight: 20,
    marginBottom: 24
  } as TextStyle,

  ScrollView: {

  }
})
