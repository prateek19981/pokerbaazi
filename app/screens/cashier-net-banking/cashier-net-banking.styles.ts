import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'
import { Device } from '@utils'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
  } as ViewStyle,

  FullFlex: {
    flex: 1,
  } as ViewStyle,

  SearchBoxContainer: {
    backgroundColor: colors.inverseWhiteBlackColor,
    marginVertical: 20,
    marginHorizontal: 12,
    padding: 10,
    flexDirection: 'row'
  } as ViewStyle,

  SearchInput: {
    flex: 1,
    color: colors.inverseBlackWhiteColor,
  } as ViewStyle,

  BankNameContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: colors.inverseWhiteBlackColor,
    borderBottomWidth: 1,
    borderBottomColor: isDark ? colors.palette.grey41 : colors.palette.greyEB,
  } as ViewStyle,

  BankLabelContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  NameContainer: {
    color: colors.inverseBlackWhiteColor,
  } as TextStyle,

  AbsoluteCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2,
    position: 'absolute',
    left: 0,
    right: 0,
    top: Device.tableTabsTop + 40,
    bottom: 0
  } as ViewStyle,

  AddAmountContainer: {
    height: 50,
    backgroundColor: colors.headerColor,
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  AddAmountText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.headerTitleColor
  } as TextStyle,

  AddAmountValue: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.regular,
    color: colors.headerTitleColor
  } as TextStyle,

  NoteContainer: {
    flexDirection: 'row',
    paddingHorizontal: 5,
    marginTop: 7,
    backgroundColor: isDark ? colors.palette.grey41 : colors.palette.greyF1,
    borderLeftWidth: 2,
    borderLeftColor: colors.palette.goldFB,
    borderRadius: 2,
    alignItems: 'center',
    paddingVertical: 5,
  } as ViewStyle,

  NoteBold: {
    fontFamily: fonts.medium,
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    paddingHorizontal: 5
  } as TextStyle,

  Note: {
    fontFamily: fonts.regular,
    fontSize: 10,
    color: isDark ? colors.palette.whiteEA : colors.palette.greyD4D,
    marginRight: 15,
    paddingRight: 16
  } as TextStyle
})
