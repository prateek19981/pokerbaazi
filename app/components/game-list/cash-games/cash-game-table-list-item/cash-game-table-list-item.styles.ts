import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors, isDark) => ({
  CardContainerWrapper: {
    marginHorizontal: 16,
    marginVertical: isDark ? 8 : 8,
    backgroundColor: colors.cardViewBackgroundColor,
    borderRadius: 12,
    borderWidth: 0.5,
    borderColor: colors.palette.greyE6E
  } as ViewStyle,

  CardContainer: {
    paddingVertical: 12,
    paddingHorizontal: 16
  } as ViewStyle,

  TestLabel: {
    fontSize: 8,
    position: 'absolute',
    bottom: 4,
    right: 6,
    color: colors.inverseBlackWhiteColor,
    fontFamily: fonts.regular
  } as TextStyle,

  TableInfoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flex: 1
  } as ViewStyle,

  TableLeftContainer: {
    flexDirection: 'row',
    gap: 32
  } as ViewStyle,

  TableLeftSeatsContainer: {
    flexDirection: 'row'
  } as ViewStyle,

  TableValueContainer: {
    justifyContent: 'center'
  } as ViewStyle,

  TableValue: {
    color: colors.palette.black212,
    fontFamily: fonts.medium,
    fontSize: 16
  } as TextStyle,

  TableInfo: {
    color: colors.palette.greyA6A,
    fontFamily: fonts.regular,
    fontSize: 10
  } as TextStyle,

  TableRightContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12
  } as ViewStyle,

  TableBuyInContainer: {
    flexDirection: 'row',
    gap: 6,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  BuyInIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
    borderRadius: 4
  } as ImageStyle,

  CashIcon: {
    width: 24,
    height: 24
  } as ImageStyle,

  CardDivider: {
    height: 0.5,
    backgroundColor: colors.palette.greyE6E,
    marginVertical: 8
  } as ViewStyle,

  TableSpecsContainer: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center'
  } as ViewStyle,

  SpecsIcon: {
    height: 19,
    width: 19
  } as ImageStyle,

  EVSpecsIcon: {
    height: 17,
    width: 17
  } as ImageStyle

}))
