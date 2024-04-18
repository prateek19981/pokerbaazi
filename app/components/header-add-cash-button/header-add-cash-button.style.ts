import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any) => StyleSheet.create({

  Container: {
    borderRadius: 20,
    backgroundColor: colors.palette.transparent,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginRight: 5,
    paddingHorizontal: 5,
    minWidth: 100,
  } as ViewStyle,

  FreeContainer: {
    borderRadius: 20,
    backgroundColor: colors.palette.red,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  } as ViewStyle,

  WalletImage: {
    height: 20,
    width: 20,
    marginTop: -2,
    marginLeft: 2,
    marginRight: 5,
  } as ImageStyle,

  AmountContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  } as TextStyle,

  AmountText: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.medium,
  } as TextStyle,

  AddIconWrapper: {
    borderRadius: 7.5,
    backgroundColor: colors.palette.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 4,
  } as ViewStyle,

  ChipIcon: {
    width: 20,
    height: 20,
    padding: 4
  } as ViewStyle,

  TableRoundButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 24,
    marginRight: 20,
    marginLeft: 18,
  } as ViewStyle,
  ChipIconContainer: {
    height: 24,
    width: 24,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle

})
