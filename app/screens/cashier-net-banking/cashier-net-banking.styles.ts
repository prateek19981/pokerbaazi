import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Device } from '@utils'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
    backgroundColor: colors.palette.greyF2,
    paddingBottom: 20
  } as ViewStyle,

  FullFlex: {
    flex: 1,
  } as ViewStyle,

  SearchBoxContainer: {
    backgroundColor: colors.palette.white,
    marginVertical: 20,
    marginHorizontal: 12,
    padding: 10,
    flexDirection: 'row'
  } as ViewStyle,

  SearchInput: {
    flex: 1
  } as ViewStyle,

  BankNameContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: colors.palette.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.palette.greyEB,
    alignItems: 'center'
  } as ViewStyle,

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
    backgroundColor: colors.palette.white,
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  AddAmountText: {
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.regular,
    color: colors.palette.black153
  } as TextStyle,

  AddAmountValue: {
    fontSize: 18,
    lineHeight: 25,
    fontFamily: fonts.regular,
    color: colors.palette.black153
  } as TextStyle,
})
