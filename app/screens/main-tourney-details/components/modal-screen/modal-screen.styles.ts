import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '../../../../theme'

export const styles = StyleSheet.create({
  Container: {
    height: 260,
    backgroundColor: colors.palette.white,
    paddingLeft: 30,
    paddingRight: 30,
    paddingBottom: 30,
  } as ViewStyle,

  Title: {
    marginTop: 39,
    color: colors.palette.black1C,
    fontSize: 16,
    lineHeight: 19,
    textAlign: 'center',
    fontFamily: fonts.regular
  } as TextStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.regular
  } as TextStyle,

  Button: {
    borderRadius: 5,
    backgroundColor: colors.palette.blue04,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',

  } as ViewStyle,

  BalanceView: {
    flex: 1,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'center'
  } as ViewStyle,

  BuyInContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BalanceContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  StaticText: {
    color: colors.palette.grey9A,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12
  } as TextStyle,

  BuyInRow: {
    flexDirection: 'row'
  } as ViewStyle,

  BalanceRow: {
    flexDirection: 'row',
  } as ViewStyle,

  Icon: {
    height: 16, width: 16, marginTop: 1
  } as ImageStyle,

  AmountText: {
    color: colors.palette.black,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 20,
    marginLeft: 4
  } as TextStyle
})
