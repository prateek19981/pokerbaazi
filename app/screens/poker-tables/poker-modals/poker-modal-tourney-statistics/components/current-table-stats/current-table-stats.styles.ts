import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const SEAT_WIDTH = 32
export const RANK_WIDTH = 46
export const WINNINGS_WIDTH = 86
export const POY_POINTS_WIDTH = 64
export const LABEL_HEIGHT = 44
export const ROW_HEIGHT = 44

export const styles = StyleSheet.create({
  Container: {
    width: '100%',
    flex: 1,
    paddingTop: 10,
    paddingHorizontal: 10
  } as ViewStyle,

  ContentContainer: {
    backgroundColor: colors.sideDrawerContentBackgroundColorV2,
    borderRadius: 12,
    flex: 1,
    width: '100%',
    overflow: 'hidden'
  } as ViewStyle,

  TableHeaderContainer: {
    height: LABEL_HEIGHT,
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  FieldCell: {
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  RankContainer: {
    width: RANK_WIDTH
  } as ViewStyle,

  UsernameContainer: {
    flex: 1,
    alignItems: 'flex-start'
  } as ViewStyle,

  PodiumRankImage: {
    width: 22,
    height: 22
  } as ImageStyle,

  SeatContainer: {
    marginLeft: 8,
    width: SEAT_WIDTH
  } as TextStyle,

  POYPointsContainer: {
    alignItems: 'flex-start',
    marginLeft: 8,
    width: POY_POINTS_WIDTH
  } as TextStyle,

  WinningsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    width: WINNINGS_WIDTH
  } as TextStyle,

  TitleText: {
    color: colors.sideDrawerHeaderLabelColorV2,
    fontFamily: fonts.medium,
    fontSize: 10,
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center'
  } as TextStyle,

  RowInfoText: {
    textAlign: 'center',
    fontFamily: fonts.medium,
    fontSize: 11
  } as TextStyle,

  RankText: {

  } as TextStyle,

  POYPointsText: {
    textAlign: 'left'
  } as TextStyle,

  UsernameText: {
    textAlign: 'left'
  } as TextStyle,

  LocationText: {
    marginTop: 2,
    textAlign: 'left',
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.grayCC
  } as TextStyle,

  SeatText: {

  } as TextStyle,

  WinningsText: {
    textAlign: 'left',
    color: colors.palette.yellow85
  } as TextStyle,

  WinningsTextLabel: {
    textAlign: 'left'
  } as TextStyle,

  MoneyIcon: {
    width: 14,
    height: 14,
    marginRight: 4
  } as ImageStyle,

  BBText: {
    fontSize: 9
  } as TextStyle,

  RowContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2
  } as ViewStyle,

  FieldContainer: {
    height: ROW_HEIGHT,
    alignItems: 'center',
    flexDirection: 'row',
    borderTopWidth: 0.5,
    borderTopColor: colors.sideDrawerSeparatorColorV2
  } as ViewStyle,

  FieldContainerTopRow: {
    borderTopWidth: 0,
    borderTopColor: colors.palette.transparent
  } as ViewStyle
})
