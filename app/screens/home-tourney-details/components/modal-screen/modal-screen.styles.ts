import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  Container: {
    backgroundColor: colors.screenBackgroundColorLow,
    borderTopLeftRadius: 35,
    borderTopRightRadius: 35,
    height: 250,
  } as ViewStyle,

  Modal: {
    justifyContent: 'flex-end',
  } as ViewStyle,

  ModalContainer: {
    display: 'flex',
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
    justifyContent: 'flex-end',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
  } as ViewStyle,

  BackDropContainer: {
    // flex: 5,
  } as ViewStyle,

  CloseButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: 6,
    paddingTop: 15,
  } as ViewStyle,

  CloseHandleContainer: {
    backgroundColor: colors.palette.grey9D,
    height: 4,
    width: 32,
    borderRadius: 5,
    alignSelf: 'center',
  } as ViewStyle,

  TitleContainer: {
    flex: 0.2,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: '2%',
    marginHorizontal: 20,
  } as ViewStyle,

  TitleText: {
    fontSize: 16,
    color: isDark ? colors.palette.whiteEA : colors.palette.black24,
    fontFamily: fonts.medium,
  } as TextStyle,

  ContentContainer: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorLow,
    paddingBottom: 30,
  } as ViewStyle,

  Title: {
    marginTop: 39,
    color: colors.palette.black1C,
    fontSize: 16,
    lineHeight: 19,
    textAlign: 'center',
    fontFamily: fonts.regular,
  } as TextStyle,

  ButtonText: {
    color: colors.palette.white,
    fontSize: 16,
    lineHeight: 19,
    fontFamily: fonts.regular,
  } as TextStyle,

  Button: {
    borderRadius: 5,
    backgroundColor: colors.palette.blue04,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 30,
  } as ViewStyle,

  BalanceView: {
    flex: 1,
    alignSelf: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  BuyInContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  BalanceContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  StaticTextRight: {
    color: colors.palette.grey9A,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    marginRight: 11
  } as TextStyle,

  StaticTextLeft: {
    color: colors.palette.grey9A,
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 12,
    marginLeft: 11
  } as TextStyle,

  BuyInRow: {
    flexDirection: 'row',
  } as ViewStyle,

  BalanceRow: {
    flexDirection: 'row',
  } as ViewStyle,

  TableRoundButton: {
    height: 16,
    width: 16,
    marginTop: 1,
  } as ImageStyle,

  AmountText: {
    color: isDark ? colors.palette.whiteEA : colors.palette.black,
    fontFamily: fonts.regular,
    fontSize: 16,
    lineHeight: 20,
    marginLeft: 4,
  } as TextStyle,

  BonusNotAllowedText: {
    textAlign: 'center',
    fontFamily: fonts.regular,
    fontSize: 10,
    marginBottom: 4,
    color: colors.palette.red06
  } as TextStyle
})
