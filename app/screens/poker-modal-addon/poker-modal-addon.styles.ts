import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { Z_INDEX_MODALS } from '../poker-table-view/poker-table-view.config'

export const styles = StyleSheet.create({

  BalanceContainer: {
    borderBottomColor: colors.palette.whiteO1,
    borderBottomWidth: 1,
    paddingVertical: 21,
    flexDirection: 'row',
    paddingLeft: 40,
    alignItems: 'center',
  } as ViewStyle,

  Balance: {
    color: colors.palette.white,
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 14,
  } as TextStyle,

  BalanceValue: {
    fontSize: 17,
    paddingLeft: 5,
  } as TextStyle,

  ModalStyle: {
    zIndex: Z_INDEX_MODALS.ADD_ON_ACTION
  } as ViewStyle,

  BalanceChips: {
    marginLeft: 15,
  } as TextStyle,

  Header: {
    borderBottomColor: colors.palette.black15,
    borderBottomWidth: 1,
    justifyContent: 'center',
    paddingBottom: 11,
    paddingTop: 8,
    backgroundColor: colors.palette.black11,
    borderTopLeftRadius: 100,
    borderTopRightRadius: 100,
  } as ViewStyle,

  Nodge: {
    alignSelf: 'center',
    backgroundColor: colors.palette.white,
    borderRadius: 5,
    height: 2,
    width: 24,
    marginTop: 8,
  } as ViewStyle,

  Title: {
    color: colors.palette.white,
    fontFamily: fonts.regular,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 13,
  } as ViewStyle,

  AddOnButton: {
    height: 41,
    width: 136,
    backgroundColor: colors.palette.blue4A,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: colors.palette.blue06,
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  AddOnButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    fontFamily: fonts.regular,
    textAlign: 'center'
  } as TextStyle,

  AddOnText: {
    fontSize: 16,
    fontFamily: fonts.regular,
    color: colors.palette.white,
    marginVertical: 7,
    padding: 0,
  } as TextStyle,

  AddOnContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 45,
  } as ViewStyle,

  Container: {
    height: 333,
    backgroundColor: colors.palette.black18,
    borderTopLeftRadius: 50,
    borderTopRightRadius: 50,
  } as ViewStyle,

  Modal: {
    justifyContent: 'flex-end',
  } as ViewStyle,

})
