import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  AddressDetailHeader: {
    marginTop: 21,
    marginLeft: 16
  } as ViewStyle,

  PickerStyle: {
    width: Device.screenWidth - 50
  },

  AddressDetailHeaderText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 14,
    color: colors.palette.blackFF
  } as TextStyle,

  InputTopContainer: {
    marginHorizontal: 16,
    marginTop: 8,
  } as ViewStyle,

  InputContainer: {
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

  PickerPlaceholderView: {
    marginTop: 15,
    marginHorizontal: 16,
  } as ViewStyle,

  StateErrorText: {
    fontSize: 10,
    color: colors.palette.redFF,
    marginHorizontal: 16,
  } as TextStyle,

  CheckBoxContainer: {
    alignItems: 'flex-start'
  } as ViewStyle,

  CheckBoxTextStyle: {
    fontSize: 14,
    fontFamily: fonts.regular,
    lineHeight: 17,
    color: colors.palette.blackFF,
    marginLeft: 6
  } as TextStyle,

  CheckBoxContainerStyle: {
    padding: 0,
    marginHorizontal: 16,
    marginTop: 40,
    marginBottom: 22,
    backgroundColor: colors.palette.white,
    margin: 0,
    borderWidth: 0,
    alignItems: 'flex-start'
  } as ViewStyle,

  SavedAddressDetailHeader: {
    marginTop: 16,
    marginLeft: 16,
    marginBottom: 5
  } as ViewStyle,

  TagsContainer: {
    marginHorizontal: 16,
    paddingVertical: 8,
    marginBottom: 10
  } as ViewStyle,

  AddressTagView: {
    flexDirection: 'row'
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

  AddressTypeErrorText: {
    fontSize: 10,
    color: colors.palette.redFF,
    paddingTop: 2,
    marginLeft: 12
  } as TextStyle,

  ContinueButtonContainer: {
    height: Device.insetBottom ? 76 : 56,
    marginTop: 20,
  } as ViewStyle,

  ContinueButton: {
    height: 40,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.palette.grayB7,
    marginHorizontal: 16,
  } as ViewStyle,

  ContinueButtonText: {
    fontFamily: fonts.regular,
    color: colors.palette.white,
    fontSize: 14,
    lineHeight: 17
  } as TextStyle,
})
