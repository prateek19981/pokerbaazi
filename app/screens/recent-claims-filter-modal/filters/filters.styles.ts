import { StyleSheet, TextStyle, ViewStyle } from "react-native"
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  BlindContainer: {
    paddingHorizontal: 16,
    paddingTop: 24,
    height: "100%"
  } as ViewStyle,

  BlindFromText: {
    fontSize: 14,
    lineHeight: 17,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00
  } as TextStyle,

  FromPickerContainer: {
    maxHeight: 40,
    marginTop: 8
  } as ViewStyle,

  BlindToContainer: {
    marginTop: 30,
  } as ViewStyle,

  BlindToInactive: {
    display: 'none'
  } as ViewStyle,

  DropDownContentContainer: {
    borderWidth: 1,
    maxHeight: 294,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.greyE9E,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyE9E
  } as ViewStyle,

  DropDownContainer: {
    borderWidth: 1,
    borderRadius: 2,
    borderColor: isDark ? colors.palette.whiteEA : colors.palette.greyE9E,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyE9E
  } as ViewStyle,

  ListItemContainer: {
    borderTopWidth: 1,
    borderColor: colors.palette.greyE9E,
  } as ViewStyle,

  LabelText: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor
  } as TextStyle,

  GameFormatContainer: {
    paddingHorizontal: 18,
    paddingTop: 24
  } as ViewStyle,

  DateFilterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.inverseWhiteBlackColor,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'space-around',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.white : colors.palette.greyD3D,
    marginTop: 9,
    paddingVertical: 15
  } as ViewStyle,

  DateFilterScreenContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
    backgroundColor: colors.inverseWhiteBlackColor
  } as ViewStyle,

  DateFromText: {
    fontSize: 14,
    lineHeight: 17,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
  } as TextStyle,

  DateText: {
    fontSize: 16,
    textAlign: 'left',
    color: colors.palette.grey8B,
    lineHeight: 23
  } as TextStyle,

  DateToText: {
    marginTop: 24,
    fontSize: 14,
    lineHeight: 17,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
  } as TextStyle,

  PickerContainer: {
    padding: 15,
    paddingBottom: 0
  } as ViewStyle,

  PickerModal: {
    justifyContent: 'center'
  } as ViewStyle,

  SelectionTitle: {
    fontSize: 12,
    fontFamily: fonts.regular,
    lineHeight: 16,
    color: isDark ? colors.palette.whiteEA : colors.palette.grey70
  } as TextStyle,

  CheckBoxContainerStyle: {
    backgroundColor: colors.palette.transparent,
    borderWidth: 0,
    margin: 0,
  } as ViewStyle,
})
