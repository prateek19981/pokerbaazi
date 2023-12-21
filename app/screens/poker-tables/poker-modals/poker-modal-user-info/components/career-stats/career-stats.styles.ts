import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'

export const styles = StyleSheet.create({
  TournamentStatisticContainer: {
    height: STATS_CONTAINER_HEIGHT,
  } as ViewStyle,

  InfoDataRowWrapper: {
    height: 92,
    flexDirection: 'row'
  } as ViewStyle,

  DataItemContainer: {
    marginVertical: 28,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  LeftBorder: {
    borderLeftColor: colors.palette.grey,
    borderLeftWidth: 0.5
  } as ViewStyle,

  TopBorder: {
    borderTopColor: colors.palette.grey,
    borderTopWidth: 0.5,
  } as ViewStyle,

  StatsImage: {
    height: 24,
    width: 25,
    marginBottom: 4
  },

  PercentageText: {
    width: '100%',
    textAlign: 'center',
    color: colors.palette.white,
    lineHeight: 18,
    fontSize: 15,
    fontFamily: fonts.medium,
  } as TextStyle,

  CategoryText: {
    color: colors.palette.grey9A,
    lineHeight: 13,
    fontSize: 11,
    fontFamily: fonts.medium,
    marginRight: 2,
  } as TextStyle,
})
