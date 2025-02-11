import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    backgroundColor: colors.palette.whiteF3,
    borderRadius: 12,
    padding: 16,
    marginTop: 24
  } as ImageStyle,
  TopContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,
  TextContainer: {} as ViewStyle,
  ImageContainer: {} as ViewStyle,
  ImageIcon: {
    width: 28,
    height: 32
  } as ImageStyle,
  BottomContainer: {
    marginTop: 12,
    flexDirection: 'row'
  } as ViewStyle,
  MembershipContainer: {
    borderColor: colors.palette.greyE9E,
    borderWidth: 1,
    borderRadius: 8,
    backgroundColor: colors.palette.white,
    flex: 1
  } as ImageStyle,
  MembershipTouchableContainer: {
    paddingVertical: 12,
    paddingLeft: 12,
    paddingRight: 8
  },
  PrimaryText: {
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.bold,
    color: colors.palette.grey373
  } as TextStyle,
  SecondaryText: {
    fontSize: 11,
    lineHeight: 13,
    fontFamily: fonts.medium,
    color: colors.palette.grey373
  },
  TickContainer: {
    marginTop: 16
  },
  MonthText: {
    fontSize: 12,
    lineHeight: 15,
    fontFamily: fonts.semibold,
    color: colors.palette.grey373,
    marginBottom: 4
  } as TextStyle,
  PriceText: {
    fontSize: 11,
    lineHeight: 15,
    color: colors.palette.grey373
  } as TextStyle,
  MarginLeft: {
    marginLeft: 12
  } as ImageStyle,
  PriceContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  BoldText: {
    fontFamily: fonts.bold
  } as TextStyle,
  StrikeValue: {
    textDecorationLine: 'line-through'
  } as TextStyle
}))
