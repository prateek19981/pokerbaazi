import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CardsContainer: {
    marginTop: 10,
    paddingHorizontal: 10,
  } as ViewStyle,

  Row: {
    flexDirection: 'row',
  } as ViewStyle,

  Container: {
    flex: 1,
  } as ViewStyle,

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ButtonContainer: {
    marginLeft: 10,
    marginTop: 7,
  } as ViewStyle,

  ButtonBackground: {
    borderRadius: 6,
    overflow: 'hidden',
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  ButtonBackgroundChecked: {
    borderColor: colors.palette.blue04,
    backgroundColor: colors.palette.transparent,
  } as ViewStyle,

  CardContainer: {
    paddingVertical: 12,
    marginHorizontal: 15,
    marginTop: 7,
    marginBottom: 10,
  } as ViewStyle,

  LeftText: {
    fontSize: 11,
    lineHeight: 16,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3,
  } as TextStyle,

  LeftTextType: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.black00,
  } as TextStyle,

  RightText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
  } as TextStyle,

  LeftTextStatus: {
    fontSize: 14,
    fontFamily: fonts.regular,
    color: colors.palette.white,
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

  TextContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomColor: colors.palette.greyF0,
    borderBottomWidth: 1,
    paddingBottom: 8,
  } as ViewStyle,

  CardContent: {
    paddingHorizontal: 15,
    paddingTop: 10,
    paddingBottom: 2,
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  ButtonBorder: {
    borderWidth: 1,
    borderRadius: 6.35,
    borderColor: colors.palette.grey9E,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
  } as ViewStyle,

  ButtonBorderChecked: {
    borderColor: colors.palette.blue04,
  } as ViewStyle,

  TableButtonTitle: {
    fontFamily: fonts.regular,
    color: colors.palette.grey9E,
    lineHeight: 17,
    fontSize: 12,
    marginVertical: 5,
  } as TextStyle,

  ButtonTitleChecked: {
    color: colors.palette.blue04,
  } as TextStyle,

  IconContainer: {
    width: 16,
  } as ViewStyle,

  FilterOverlayIconContainer: {
    width: 16,
  } as ViewStyle,

  FilterOverlayIcon: {
    marginRight: 6,
  } as ViewStyle,

  TableRoundButton: {
    marginLeft: 0,
  } as ViewStyle,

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

  DepositCodeContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 21,
    width: 91,
    marginLeft: -30,
    marginTop: -15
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
    // justifyContent: 'center',
    // alignItems: 'center',
  } as ViewStyle,

  ScissorIcon: {
    alignSelf: 'flex-start',
    marginTop: -8
  } as ViewStyle,

  DepositCodeButtonText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    padding: 3,
    textAlign: 'center'
  } as TextStyle,

  NoDataContainer: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  ActivityIndicator: {
    marginVertical: 20,
  } as ViewStyle,
})
