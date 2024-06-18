import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'
import { colors, fonts } from '@theme'
import { POPUP_WIDTH } from '../../../constants'

const PADDING = 20
export const PIE_SIZE = 100

export const styles = StyleSheet.create({
  StatisticContainer: {
    height: STATS_CONTAINER_HEIGHT,
  } as ViewStyle,

  StatsSingleItemsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  } as ViewStyle,

  SeparatorRow: {
    backgroundColor: colors.palette.grey,
    marginHorizontal: PADDING * 2,
    height: 0.5,
  } as ViewStyle,

  SeparateStatView: {
    width: (POPUP_WIDTH - (PADDING * 2)) / 4,
    height: 61,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  PercentageText: {
    width: '100%',
    textAlign: 'center',
    color: colors.palette.white,
    fontSize: 15,
    fontFamily: fonts.medium,
    marginBottom: 4,
  } as TextStyle,

  Separator: {
    backgroundColor: colors.palette.grey,
    height: 19,
    width: 0.5,
  } as ViewStyle,

  StatsFantasyProgressBarContainer: {
    flexDirection: 'row',
    paddingHorizontal: PADDING,
    justifyContent: 'space-around',
    paddingVertical: 10,
    flex: 1,
  } as ViewStyle,

  PieContainer: {
    width: '50%',
    alignItems: 'center',
    justifyContent: 'space-around',
  } as ViewStyle,

  VictoryPieContainer: {
    marginTop: 8,
    height: PIE_SIZE / 2,
    width: PIE_SIZE,
  } as ViewStyle,

  EnteringFantasyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  EnteringFantasyText: {
    color: colors.palette.grey9A,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginRight: 4,
  } as TextStyle,

  TotalHandsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: PADDING,
  } as ViewStyle,

  TotalHandsLabel: {
    color: colors.palette.grey9A,
    fontSize: 14,
    fontFamily: fonts.medium,
    textAlign: 'left',
    marginLeft: 6,
  } as TextStyle,

  TotalHandsTextValue: {
    color: colors.palette.white,
  } as TextStyle,

  FantasyLabelContainer: {
    paddingLeft: 10,
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: '50%',
  } as ViewStyle,

  LabelText: {
    textAlign: 'left',
    fontSize: 14,
    fontFamily: fonts.medium,
    marginVertical: 2,
  } as TextStyle,

  BottomSheetHandleIndicatorStyle: {
    backgroundColor: colors.palette.white,
  } as ViewStyle,

  BottomSheetBackgroundStyle: {
    backgroundColor: colors.modalBackgroundColor,
  } as ViewStyle
})
