import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { Device } from '@utils'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  FullFlex: {
    flex: 1
  } as ViewStyle,

  CenterFlex: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'center'
  } as ViewStyle,

  LottieView: {
    height: Device.horizontalScale(360),
    width: Device.horizontalScale(360)
  } as ViewStyle,

  ButtonWrapper: {
    marginBottom: Device.verticalScale(40),
    marginHorizontal: 30,
    flexDirection: 'row'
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
    height: 50,
    backgroundColor: colors.palette.blue67,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1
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
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey64,
  } as ViewStyle,

  AmountText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    lineHeight: 17,
    color: colors.palette.grey64,
  } as TextStyle,

  StartPlayingText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.white
  } as TextStyle,

  LobbyButton: {
    height: 50,
    backgroundColor: colors.palette.transparent,
    borderWidth: 1,
    borderColor: colors.palette.blue67,
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    marginLeft: 12
  } as ViewStyle,

  LobbyButtonText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    color: colors.palette.blue67
  } as TextStyle,
})
