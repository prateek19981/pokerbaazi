import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  ScreenContainer: {
    flexGrow: 1,
  } as ViewStyle,

  Container: {
    flexGrow: 1,
  } as ViewStyle,

  AddressDetailHeader: {
    marginTop: 21,
    marginLeft: 16
  } as ViewStyle,

  AddressDetailHeaderText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.blackFF
  } as TextStyle,

  ProductContainer: {
    marginVertical: 15,
    height: 310,
    borderRadius: 23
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
    borderRadius: 21,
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

  ConfirmAddressText: {
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 16,
    color: colors.palette.black5F
  } as TextStyle,

  InfoContainer: {
    marginBottom: 38,
  } as ViewStyle,

  InputContainer: {
    marginHorizontal: 16,
    marginTop: 8,
    // paddingLeft: 16
  } as ViewStyle,

  LoginPosition: {
    marginTop: 25,
    marginHorizontal: 16,
  },

  PickerPlaceholderDefaultText: {
    color: colors.palette.grey9E,
    fontSize: 14,
    lineHeight: 30
  } as TextStyle,

  PickerPlaceholderText: {
    fontSize: 14,
    color: colors.palette.darkGrey,
    lineHeight: 30,
  } as TextStyle,

  StateErrorText: {
    fontSize: 10,
    color: colors.palette.redFF,
    marginHorizontal: 16,
  } as TextStyle,

  CheckBoxContainerStyle: {
    padding: 0,
    marginHorizontal: 16,
    marginTop: 40,
    marginBottom: 22,
    backgroundColor: colors.palette.white,
    margin: 0,
    borderWidth: 0,
    // position: 'absolute',
    // top: 14,
    // left: -2
  } as ViewStyle,

  CheckBoxTextStyle: {
    fontSize: 14,
    fontFamily: fonts.light,
    lineHeight: 17,
    color: colors.palette.blackFF,
    marginLeft: 6
  } as TextStyle,

  SavedAddressDetailHeader: {
    marginTop: 16,
    marginLeft: 16,
    marginBottom: 5
  } as ViewStyle,

  TagsContainer: {
    flexDirection: 'row',
    marginHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 10
  } as ViewStyle,

  AddressTagContainer: {
    width: 87,
    height: 29,
    borderRadius: 15,
    borderWidth: 0.5,
    borderColor: colors.palette.grey9E,
    backgroundColor: colors.palette.gray9E,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 7
  } as ViewStyle,

  AddressTag: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.palette.grey9E,
    lineHeight: 17
  } as TextStyle,

  ContinueButtonContainer: {
    // marginTop: 10,
    marginBottom: 21
  } as ViewStyle,

  ContinueButton: {
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.grayB7,
    marginHorizontal: 16
  } as ViewStyle,

  ContinueButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,

  PickerPlaceholderView: {
    marginTop: 15,
    marginHorizontal: 16,
  } as ViewStyle,

  ButtonWrraper: {
    flexDirection: 'row',
  } as ViewStyle,

  VerificationButtonContainer: {
    marginTop: 22,
    marginHorizontal: 15,
    flex: 1
  } as ViewStyle,

  ButtonContainer: {
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  ButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14
  } as TextStyle
})
