import { createStyleSheet, fonts } from '@theme'
import { ImageStyle, TextStyle, ViewStyle } from 'react-native'

export const makeStyles = createStyleSheet((colors) => ({
  Container: {
    backgroundColor: colors.palette.whiteF3,
    borderRadius: 12,
    padding: 12,
    marginTop: 15,
    marginHorizontal: 15
  } as ImageStyle,
  TopContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  } as ViewStyle,
  TextContainer: {} as ViewStyle,
  ImageIcon: {
    width: 12,
    height: 14
  } as ImageStyle,
  ImageIconSmall: {
    width: 9,
    height: 10
  } as ImageStyle,
  BottomContainer: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 16
  } as ViewStyle,
  MembershipContainer: {
    borderColor: colors.palette.greyE9E,
    borderWidth: 0.5,
    borderRadius: 8,
    backgroundColor: colors.palette.white,
    flex: 1
  },
  MembershipCardSelected: {
    borderWidth: 0.5,
    borderColor: colors.palette.transparent,
    backgroundColor: colors.palette.transparent
  },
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
    fontSize: 10,
    lineHeight: 12,
    color: colors.palette.grey373,
    fontFamily: fonts.medium
  },
  TickContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4
  } as ViewStyle,
  MonthText: {
    fontSize: 12,
    fontFamily: fonts.semibold,
    color: colors.palette.grey373,
    marginBottom: 2
  } as TextStyle,
  PriceText: {
    fontSize: 12,
    color: colors.palette.grey373,
    fontFamily: fonts.semibold
  } as TextStyle,
  MarginLeft: {
    marginLeft: 12
  } as ImageStyle,
  PriceContainer: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  BoldText: {
    fontFamily: fonts.bold
  } as TextStyle,
  StrikeValue: {
    textDecorationLine: 'line-through',
    fontFamily: fonts.regular
  } as TextStyle,

  CheckBox: {
    width: 16,
    height: 16
  },
  RecommededContainer: {
    paddingVertical: 2.25,
    paddingHorizontal: 4,
    borderBottomLeftRadius: 4,
    borderTopRightRadius: 8,
    position: 'absolute',
    right: 0,
    top: 0
  } as ViewStyle,

  RecommendText: {
    fontSize: 7,
    lineHeight: 9,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  }
}))
