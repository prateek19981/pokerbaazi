import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: any, isDark: boolean) => StyleSheet.create({
  FullFlex: {
    flex: 1,
    backgroundColor: colors.screenBackgroundColorHigh,
  } as ViewStyle,

  CardContainer: {
    marginHorizontal: 15,
    marginVertical: 10,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
  } as ViewStyle,

  HeaderContainer: {
    padding: 8,
    flexDirection: 'row',
    borderBottomWidth: 0.5,
    borderBottomColor: isDark ? colors.palette.grey3B : colors.palette.greyEB,
    justifyContent: 'space-between'
  } as ViewStyle,

  HeaderLeft: {
    flexDirection: 'row'
  } as ViewStyle,

  BodyContainer: {
    paddingLeft: 10,
    paddingBottom: 12,
    paddingRight: 16,
    paddingTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  } as ViewStyle,

  ActionTextContainer: {
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 2,
    backgroundColor: colors.palette.blue67,
    minWidth: 33,
  } as ViewStyle,

  RITTextContainer: {
    backgroundColor: colors.palette.grey777,
    paddingHorizontal: 4,
  } as ViewStyle,

  AmountWinContainer: {
    alignItems: 'flex-end'
  } as ViewStyle,

  AmountTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  } as ViewStyle,

  HeaderText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular,
    marginLeft: 17,
  } as TextStyle,

  ActionText: {
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.white,
    fontFamily: fonts.regular,
    textAlign: 'center',
  } as TextStyle,

  AmountText: {
    fontSize: 14,
    color: colors.palette.green8B,
    fontFamily: fonts.medium,
    marginRight: 4,
  } as TextStyle,

  AmountTextLoss: {
    color: colors.palette.redE85,
  } as ViewStyle,

  BbInfoText: {
    fontFamily: fonts.regular,
    fontSize: 10,
    lineHeight: 15,
    color: colors.palette.green8B,
  } as TextStyle,

  BbInfoTextLoss: {
    color: colors.palette.redE85,
  } as TextStyle,

  PositionText: {
    fontSize: 12,
    color: colors.palette.green04,
    fontFamily: fonts.medium,
  } as TextStyle,

  Arrow: {
    marginLeft: 20,
  } as ViewStyle,

  RITMainCard: {
    marginBottom: 1,
  } as ViewStyle,

  RITCard: {
    marginTop: 0,
    marginBottom: 1,
  } as ViewStyle,

  RITLastCard: {
    marginBottom: 15
  }as ViewStyle,

  ArrowIcon: {
    color: isDark ? colors.palette.white : colors.palette.grey9E
  },
  Icon: {
    paddingHorizontal: 2
  } as ViewStyle,

  EVBadge: {
    borderColor: isDark ? colors.palette.grey16 : colors.palette.orange32,
    borderWidth: 0.3,
    backgroundColor: isDark ? colors.palette.black00 : colors.palette.orange04,
    borderRadius: 2,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-end',
    marginRight: 6
  } as ViewStyle,

  EVUsed: {
    color: colors.palette.redF27,
    fontFamily: fonts.medium,
    fontSize: 10,
    lineHeight: 12,
    paddingVertical: 2,
    paddingHorizontal: 4
  } as TextStyle
})
