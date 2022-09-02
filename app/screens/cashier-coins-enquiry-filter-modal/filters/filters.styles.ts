import { StyleSheet, TextStyle, ViewStyle } from "react-native"
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  BlindContainer: {
    paddingHorizontal: 16,
    paddingTop: 15,
    height: "100%"
  } as ViewStyle,

  BlindsLabel: {
    fontSize: 14,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.regular,
  } as TextStyle,

  BlindToContainer: {
    marginTop: 20,
  } as ViewStyle,

  BlindToInactive: {
    display: 'none'
  } as ViewStyle,

  DropDownContentContainer: {
    borderWidth: 1,
    maxHeight: 200,
    borderColor: isDark ? colors.palette.grey36 : colors.palette.greyE9E,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyE9E,
    marginTop: 5
  } as ViewStyle,

  DropDownContainer: {
    borderWidth: 1,
    borderRadius: 2,
    borderColor: isDark ? colors.palette.grey36 : colors.palette.greyE9E,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.greyE9E,
    paddingVertical: 5,
    minHeight: 0,
    marginTop: 5
  } as ViewStyle,

  ListItemContainer: {
    borderTopWidth: 1,
    borderColor: isDark ? colors.palette.grey36 : colors.palette.greyE9E,
  } as ViewStyle,

  LabelText: {
    fontSize: 14,
    color: colors.inverseBlackWhiteColor,
    marginTop: 0,
    fontFamily: fonts.regular,
  } as TextStyle,

  GameFormatContainer: {
    paddingHorizontal: 10,
    paddingTop: 15
  } as ViewStyle,

  DateFilterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.inverseWhiteBlackColor,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: isDark ? colors.palette.grey36 : colors.palette.greyD3D,
    marginTop: 9,
    paddingHorizontal: 10,
    paddingVertical: 8,

  } as ViewStyle,

  DateFilterScreenContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 24,
  } as ViewStyle,

  DateFromText: {
    fontSize: 14,
    lineHeight: 17,
    color: isDark ? colors.palette.whiteEA : colors.palette.black00,
    fontFamily: fonts.regular,
  } as TextStyle,

  DateText: {
    fontSize: 14,
    textAlign: 'center',
    flex: 1,
    color: colors.palette.grey8B,
    fontFamily: fonts.regular,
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
