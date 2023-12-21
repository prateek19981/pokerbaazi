import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'

export const styles = StyleSheet.create({
  Container: {
    flexDirection: 'row',
    marginHorizontal: 24,
    height: STATS_CONTAINER_HEIGHT,
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  StatContainer: {
    alignItems: 'center',
  } as ViewStyle,

  StatsValueContainer: {
    marginBottom: 10
  } as ViewStyle,

  ValueContainer: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  ValueText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.palette.grey9FA,
  } as TextStyle,
})
