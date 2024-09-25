import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'

export const styles = StyleSheet.create({
  StatisticContainer: {
    height: STATS_CONTAINER_HEIGHT,
    paddingVertical: 10
  } as ViewStyle,

  AOFStats: {
    flex: 1,
    marginHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around'
  } as ViewStyle,

  StatContainer: {
    alignItems: 'center'
  } as ViewStyle,

  StatsValueContainer: {
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  StatValue: {
    position: 'absolute',
    fontSize: 16,
    fontFamily: fonts.semibold,
    color: colors.palette.white
  } as TextStyle,

  ValueContainer: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center'
  } as ViewStyle,

  ValueText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.grey9FA
  } as TextStyle
})
