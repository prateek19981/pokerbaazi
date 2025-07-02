import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'

export const RANK_WIDTH = 50
export const STACK_WIDTH = 60
export const POY_POINTS_WIDTH = 54
export const PAYOUT_WIDTH = 78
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

  POYPointsContainer: {
    alignItems: 'flex-start',
    marginLeft: 4,
    width: POY_POINTS_WIDTH
  } as ViewStyle,

  POYPointsContainerLast: {
    marginRight: 12
  } as ViewStyle,

  StackContainer: {
    alignItems: 'flex-start',
    marginLeft: 8,
    width: STACK_WIDTH
  } as ViewStyle,

  PayoutContainer: {
    flexDirection: 'row',
    marginLeft: 8,
    justifyContent: 'flex-start',
    width: PAYOUT_WIDTH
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
    // width: RANK_WIDTH
  } as TextStyle,

  UsernameText: {
    textAlign: 'left'
  } as ViewStyle,

  LocationText: {
    marginTop: 2,
    textAlign: 'left',
    fontFamily: fonts.medium,
    fontSize: 10,
    color: colors.palette.grayCC
  } as TextStyle,

  StackText: {
    textAlign: 'left'
  } as TextStyle,

  POYPointsText: {
    textAlign: 'left'
  } as TextStyle,

  EliminatedText: {
    color: colors.palette.redE85
  } as TextStyle,

  PayoutText: {

  } as TextStyle,

  BBText: {
    fontSize: 9
  } as TextStyle,

  MoneyIcon: {
    width: 14,
    height: 14,
    marginRight: 4
  } as ImageStyle,

  TicketIcon: {
    width: 20,
    height: 20
  } as ImageStyle,

  RowContainer: {
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2
  } as ViewStyle,

  RowContentContainer: {
    paddingBottom: ROW_HEIGHT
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
  } as ViewStyle,

  FieldContainerBusted: {
    opacity: 0.5
  } as ViewStyle,

  SelfRowContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: '100%',
    borderRadius: 12,
    backgroundColor: colors.sideDrawerHeaderBackgroundColorV2,
    borderWidth: 1,
    borderTopWidth: 1,
    borderColor: colors.sideDrawerContentHighlightBorderColorV2,
    borderTopColor: colors.sideDrawerContentHighlightBorderColorV2
  } as ViewStyle
})
