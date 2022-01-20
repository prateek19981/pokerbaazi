import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  LoaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AddIconWrapper: {
    height: 14,
    width: 14,
    borderRadius: 7,
    backgroundColor:
    colors.palette.green22,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  AmountText: {
    color: colors.inverseBlackWhiteColor,
    marginRight: 2,
    fontSize: 12,
    fontFamily: fonts.regular,
  } as TextStyle,

  AddCashText: {
    color: colors.inverseBlackWhiteColor,
    marginRight: 2,
    fontSize: 10,
    fontFamily: fonts.regular,
  } as TextStyle,

  AddCashButton: {
    borderRadius: 20,
    backgroundColor: colors.palette.transparent,
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
    marginRight: 5,
    paddingHorizontal: 5,
    width: 70,
    height: 26
  } as ViewStyle,

  AddChipsButton: {
    borderRadius: 20,
    backgroundColor: colors.palette.blue99F,
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginRight: 5,
    paddingEnd: 5,
    width: 85,
  } as ViewStyle,

  ChipIcon: {
    width: 23,
    height: 23,
    marginEnd: 5
  } as ViewStyle,

  TableRoundButton: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 32,
    width: 24,
  },

  IconWallet: {
    marginRight: 20,
    marginLeft: 18,
  },
})
