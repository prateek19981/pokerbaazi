import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const styles = StyleSheet.create({
  CardsContainer: {
    marginTop: 20,
    paddingHorizontal: 10
  } as ViewStyle,

  Container: {
    flex: 1,
    marginBottom: 15,
  } as ViewStyle,

  LoaderContainer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 9,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  Content: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between'
  } as ViewStyle,
  Row: {
    flexDirection: 'row',
  } as ViewStyle,
  ButtonContainer: {
    marginLeft: 10,
    marginTop: 17,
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
    marginTop: 7,
    marginBottom: 10,
    marginHorizontal: 15,
  } as ViewStyle,

  LeftText: {
    fontSize: 12,
    fontFamily: fonts.regular,
    color: colors.palette.greyFC,
    lineHeight: 17
  } as TextStyle,

  RightText: {
    fontSize: 10,
    fontFamily: fonts.regular,
    color: colors.palette.greyB3
  } as TextStyle,

  TextContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    borderBottomColor: colors.palette.greyF0,
    borderBottomWidth: 1,
    paddingBottom: 12
  } as ViewStyle,

  CardContent: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 3,
    width: '100%',
    justifyContent: 'flex-start'
    // flexDirection: 'row',
    // justifyContent: 'space-between',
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
    fontSize: 14,
    lineHeight: 20,
    fontFamily: fonts.medium,
  } as TextStyle,

  NoDataContainer: {
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  ActivityIndicator: {
    marginVertical: 20
  } as ViewStyle,

})
