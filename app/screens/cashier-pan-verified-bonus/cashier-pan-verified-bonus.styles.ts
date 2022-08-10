import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FullFlex: {
    flex: 1
  } as ViewStyle,

  Container: {
    flex: 1,
    alignSelf: 'center',
    marginTop: 12
  } as ViewStyle,

  CenterFlex: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'center'
  } as ViewStyle,

  RefernceCard: {
    justifyContent: 'center',
    alignItems: 'center',
    // alignSelf: 'center',
    paddingTop: 20,
    paddingBottom: 15,
    width: Device.screenWidth - 30,
    marginBottom: 15
  } as ViewStyle,

  PaymentInfoContainer: {
    width: Device.screenWidth - 30,
    marginBottom: 15,
    paddingHorizontal: 11,
    paddingVertical: 7
  } as ViewStyle,

  InfoWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8
  } as ViewStyle,

  Border: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.palette.greyA2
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
    textAlign: 'center'
  } as TextStyle,

  CustomLottieView: {
    height: Device.horizontalScale(360),
    width: Device.horizontalScale(360)
  } as ViewStyle,

  ButtonWrapper: {
    marginBottom: Device.verticalScale(40),
    marginHorizontal: 30,
  } as ViewStyle,

  SuccessInfoContainer: {
    marginHorizontal: 15,
    marginBottom: 35
  } as ViewStyle,

  DataFieldWrapper: {
    flexDirection: 'row',
    justifyContent: 'space-between'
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
    fontSize: 14,
    color: colors.palette.black00,
    marginBottom: 6
  } as TextStyle,

  BonusText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.green65,
  } as TextStyle,

  BonusDefineText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey64,
    marginBottom: 16,
  } as ViewStyle,

  TotalText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey64,
    textAlign: 'left',
    maxWidth: '85%'
  } as TextStyle,

  AmountText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey64,
  } as TextStyle,

  StartPlayingText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  LobbyButton: {
    height: 40,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    // flex: 1,
  } as ViewStyle,

  LeftSpace: {
    marginLeft: 12
  } as ViewStyle,

  LobbyButtonText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.blue67
  } as TextStyle,
})
