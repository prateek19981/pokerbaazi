import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  AddressContainer: {
    backgroundColor: colors.palette.white,
    // minHeight: 192,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 6,
    paddingHorizontal: 15,
    paddingVertical: 15
  } as ViewStyle,

  FullNameTagContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,

  FullNameContainer: {
    flexDirection: 'row',
    flex: 0.8
  } as ViewStyle,

  FullNameText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.black00,
    lineHeight: 14
  } as TextStyle,

  DefaultText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.grey9E,
    lineHeight: 14,
    marginLeft: 5
  } as TextStyle,

  AddressTagContainer: {
    width: 57,
    height: 19,
    borderRadius: 9,
    borderWidth: 0.5,
    borderColor: colors.palette.green6A,
    backgroundColor: colors.palette.greenF0,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AddressTag: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.palette.green11,
    lineHeight: 14
  } as TextStyle,

  Address: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.palette.black5F,
    lineHeight: 17,
    marginVertical: 8
  } as TextStyle,

  MobileContainer: {
    flexDirection: 'row',
    marginBottom: 39
  } as ViewStyle,

  MobileText: {
    fontFamily: fonts.light,
    fontSize: 14,
    color: colors.palette.black5F,
    lineHeight: 17,
  } as TextStyle,

  MobileNo: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.black00,
    lineHeight: 17,
  } as TextStyle,

  VerificationButtonContainer: {
    marginTop: 22,
    marginHorizontal: 15,
    flex: 1
  } as ViewStyle,

  ChangeAddressButtonContainer: {
    // marginTop: 39
  } as ViewStyle,

  ChangeAddressButton: {
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blue04,
    borderWidth: 0.7,
  } as ViewStyle,

  ChangeAddressButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,

  EstimatedDeliveryTextContainer: {
    flexDirection: 'row',
    marginTop: 22,
    marginHorizontal: 16,
  } as ViewStyle,

  EstimatedDeliveryText: {
    fontFamily: fonts.regular,
    color: colors.palette.blackFF,
    fontSize: 12,
    lineHeight: 14
  } as TextStyle,

  EstimatedDeliverySubText: {
    fontFamily: fonts.regular,
    color: colors.palette.black5F,
    fontSize: 12,
    lineHeight: 14
  } as TextStyle,

  ProductContainer: {
    marginVertical: 10,
    height: 319,
    borderRadius: 23,
    marginHorizontal: 16,
  } as ViewStyle,

  BackgroundImage: {
    height: '100%',
    width: '100%',
  } as ImageStyle,

  CardViewGradient: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden'
  } as ViewStyle,

  CrossIconContainer: {
    alignItems: 'flex-end',
    paddingTop: 10,
    paddingRight: 10
  } as ViewStyle,

  RewardsDetailsContainer: {
    alignItems: 'center'
  } as ViewStyle,

  ProductImageContainer: {
    width: '70%',
    height: 146,
  } as ViewStyle,

  ProductImage: {
    width: '100%',
    height: '100%',
  } as ImageStyle,

  ProductText1: {
    fontFamily: fonts.medium,
    fontSize: 20,
    lineHeight: 24
  } as TextStyle,

  ProductText2: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 17,
    marginTop: 4
  } as TextStyle,

  RewardsPointsContainer: {
    alignItems: 'center',
    marginTop: 11,
    marginBottom: 25
  } as ViewStyle,

  RewardsPointsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    width: 114,
    height: 44,
    backgroundColor: colors.palette.blue47,
  } as ViewStyle,

  RewardDiamondIcon: {
    width: 31,
    height: 22,
  } as ImageStyle,

  ProductPointsText: {
    fontFamily: fonts.bold,
    fontSize: 19,
    marginLeft: 11,
    lineHeight: 23
  } as TextStyle,

  ContinueButtonContainer: {
    height: Device.insetBottom ? 76 : 56,
  } as ViewStyle,

  ContinueButton: {
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
    marginHorizontal: 16
  } as ViewStyle,

  ContinueButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,
})
