import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { fonts } from '@theme'

export const makeStyles = (colors: ColorsType, isDark: boolean) => StyleSheet.create({

  CardContainerWrapper: {
    marginHorizontal: 16,
    marginVertical: 8,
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
    backgroundColor: colors.palette.green16,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
    borderRadius: 4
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
  } as ImageStyle

})
