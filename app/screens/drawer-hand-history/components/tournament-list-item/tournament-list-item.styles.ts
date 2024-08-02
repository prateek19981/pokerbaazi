import { StyleSheet, TextStyle, ViewStyle, ImageStyle } from 'react-native'
import { fonts, colors } from '@theme'

export const styles = StyleSheet.create({
  TopContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8
  } as ViewStyle,

  TourneyNameText: {
    color: colors.palette.black,
    fontSize: 12,
    lineHeight: 13,
    fontFamily: fonts.regular
  } as TextStyle,

  MainTopContainer: {
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  FlexContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  } as ViewStyle,

  Date: {
    fontSize: 10,
    lineHeight: 13,
    fontFamily: fonts.regular,
    color: colors.palette.grey909
  } as TextStyle,

  DividerContainer: {
    overflow: 'hidden',
    height: 2
  } as ViewStyle,

  DashedDivider: {
    borderStyle: 'dashed',
    borderWidth: 1,
    margin: -1,
    marginBottom: 0,
    borderColor: colors.palette.greyD3D
  } as ViewStyle,

  MainBottomContainer: {
    paddingTop: 16
  } as ViewStyle,

  TournamentRankBadge: {
    position: 'absolute',
    top: -10,
    right: 20
  } as ImageStyle,

  TournamentHeaderRankBadge: {
    position: 'absolute',
    top: -10,
    right: 16
  } as ImageStyle,

  GoldTriangle: {
    position: 'absolute',
    width: 1,
    height: 1,
    borderTopWidth: 5,
    borderLeftWidth: 4,
    borderTopColor: colors.palette.transparent,
    borderLeftColor: colors.palette.brownF02,
    borderRightColor: colors.palette.brownF02,
    right: 3,
    top: 5
  } as ViewStyle,

  SilverTriangle: {
    position: 'absolute',
    width: 1,
    height: 1,
    borderTopWidth: 5,
    borderLeftWidth: 4,
    borderTopColor: colors.palette.transparent,
    borderLeftColor: colors.palette.black212,
    borderRightColor: colors.palette.black212,
    right: 2,
    top: 5
  } as ViewStyle,

  BronzeTriangle: {
    position: 'absolute',
    width: 1,
    height: 1,
    borderTopWidth: 5,
    borderLeftWidth: 4,
    borderTopColor: colors.palette.transparent,
    borderLeftColor: colors.palette.brown30B,
    borderRightColor: colors.palette.brown30B,
    right: 2,
    top: 5
  } as ViewStyle,

  TicketStyle: {
    height: 16,
    width: 16
  } as ImageStyle
})
