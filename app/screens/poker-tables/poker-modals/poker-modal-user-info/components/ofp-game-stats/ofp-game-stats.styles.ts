import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'
import { colors, fonts } from '@theme'
import { POPUP_WIDTH } from '../../../constants'

const PADDING = 20
export const PIE_SIZE = 100

export const styles = StyleSheet.create({
  StatisticContainer: {
    height: STATS_CONTAINER_HEIGHT
  } as ViewStyle,

  StatsSingleItemsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center'
  } as ViewStyle,

  SeparatorRow: {
    backgroundColor: colors.sideDrawerSeparatorColorV2,
    marginHorizontal: PADDING * 2,
    height: 0.5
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
    fontSize: 14,
    fontFamily: fonts.semibold,
    marginBottom: 4
  } as TextStyle,

  Separator: {
    backgroundColor: colors.sideDrawerSeparatorColorV2,
    height: 19,
    width: 0.5
  } as ViewStyle,

  StatsFantasyProgressBarContainer: {
    flexDirection: 'row',
    paddingHorizontal: PADDING,
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingVertical: 10,
    flex: 1
  } as ViewStyle,

  PieContainer: {
    alignItems: 'center',
    justifyContent: 'space-around',
    height: 100
  } as ViewStyle,

  VictoryPieContainer: {
    marginTop: 8,
    height: PIE_SIZE / 2,
    width: PIE_SIZE
  } as ViewStyle,

  EnteringFantasyContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  EnteringFantasyText: {
    color: colors.sideDrawerLabelColorV2,
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'center',
    marginRight: 4
  } as TextStyle,

  TotalHandsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    paddingHorizontal: PADDING
  } as ViewStyle,

  TotalHandsLabel: {
    color: colors.sideDrawerLabelColorV2,
    fontSize: 12,
    fontFamily: fonts.medium,
    textAlign: 'left',
    marginLeft: 6
  } as TextStyle,

  TotalHandsTextValue: {
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  FantasyLabelContainer: {
    paddingLeft: 10,
    alignItems: 'flex-start',
    justifyContent: 'space-around',
    height: 100
  } as ViewStyle,

  LabelTextContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 2
  } as ViewStyle,

  LabelColor: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 6
  } as ViewStyle,

  LabelText: {
    color: colors.sideDrawerLabelColorV2,
    textAlign: 'left',
    width: 112,
    fontFamily: fonts.medium,
    fontSize: 12
  } as TextStyle,

  LabelTextValue: {
    width: 42,
    textAlign: 'right',
    fontSize: 14,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle
})
