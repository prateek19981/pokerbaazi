import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  Loader: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
    elevation: 10
  } as ViewStyle,

  AddNewAddressButtonContainer: {
    marginTop: 17,
    marginHorizontal: 16,
  } as ViewStyle,

  AddNewAddressButton: {
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blue04,
    borderWidth: 0.7,
  } as ViewStyle,

  AddNewAddressButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,

  ListContainer: {
    marginTop: 10,
  } as ViewStyle,

  ListContentContainer: {
    flexGrow: 1
  } as ViewStyle,

  ListHeader: {
    marginTop: 20,
    marginLeft: 16
  } as ViewStyle,

  ListHeaderText: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 14,
    color: colors.palette.blackFF
  } as TextStyle,

  OtherHeader: {
    marginTop: 20,
    marginLeft: 16,
    marginBottom: -10
  } as ViewStyle,

  CheckBoxAddressContainer: {
    flexDirection: 'row',
    minHeight: 112,
    marginHorizontal: 16,
    borderRadius: 6,
    backgroundColor: colors.palette.white,
    paddingTop: 13,
    paddingRight: 13,
  } as ViewStyle,

  CheckBoxContainerStyle: {
    padding: 0,
    margin: 0,
    position: 'absolute',
    top: 14,
    left: -2
  } as ViewStyle,

  AddressContainer: {
    marginLeft: 30,
    flex: 1
  } as ViewStyle,

  FullNameTagContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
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
    lineHeight: 14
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
    marginBottom: 13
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

  RemoveEditButtonContainer: {
    flexDirection: 'row',
  } as ViewStyle,

  RemoveButtonContainer: {

  } as ViewStyle,

  RemoveButton: {
    height: 42,
    width: 100,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blue04,
    borderWidth: 0.7,
  } as ViewStyle,

  RemoveButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,

  EditButtonContainer: {
    marginLeft: 6,
  } as ViewStyle,

  EditButton: {
    height: 42,
    width: 74,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.white,
    borderColor: colors.palette.blue04,
    borderWidth: 0.7,
  } as ViewStyle,

  EditButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.blue04,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,

  ContinueButtonContainer: {
    height: Device.insetBottom ? 76 : 56,
    marginHorizontal: 16,
  } as ViewStyle,

  ContinueButton: {
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.blue04,
  } as ViewStyle,

  ContinueButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,

})
