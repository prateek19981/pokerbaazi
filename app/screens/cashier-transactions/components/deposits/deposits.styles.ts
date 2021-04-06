import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  Container: {
    flex: 1,
  } as ViewStyle,

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  CardContainer: {
    paddingVertical: 12,
    marginHorizontal: 15,
    marginTop: 7,
    marginBottom: 10,
  } as ViewStyle,

  TextContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomColor: colors.palette.greyF0,
    borderBottomWidth: 1,
    paddingBottom: 8,
  } as ViewStyle,

  LeftText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  } as TextStyle,

  RightText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
  } as TextStyle,

  CardContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 2,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  LeftTextType: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
  } as TextStyle,

  LeftTextStatusContainer: {
    backgroundColor: colors.palette.green22,
    marginTop: 8,
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 4,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LeftTextStatus: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
  } as TextStyle,

  DepositCodeContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 21,
    width: 91,
    marginLeft: -30,
    marginTop: -15
  } as ViewStyle,

  ScissorIcon: {
    alignSelf: 'flex-start',
    marginTop: -8
  } as ViewStyle,

  DepositCodeButton: {
    ...StyleSheet.absoluteFillObject,
    height: 21,
    width: 81,
    borderWidth: 1,
    borderStyle: 'dotted',
    borderColor: colors.palette.blue67,
    borderRadius: 2,
    left: 7,
    top: 6,
  } as ViewStyle,

  DepositCodeButtonText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    padding: 3,
    textAlign: 'center'
  } as TextStyle,

  CashBalanceValue: {
    flex: 0.5,
    alignItems: 'flex-end',
  } as ViewStyle,

  BalanceText: {
    color: colors.palette.black27,
    fontSize: 16,
    lineHeight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  ActivityIndicator: {
    marginVertical: 20,
  } as ViewStyle,
})
