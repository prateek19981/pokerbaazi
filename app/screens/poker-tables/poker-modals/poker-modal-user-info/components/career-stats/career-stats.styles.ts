import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'

export const styles = StyleSheet.create({
  TournamentStatisticContainer: {
    height: STATS_CONTAINER_HEIGHT,
  } as ViewStyle,

  FiltersRow: {
    marginLeft: 14,
    marginTop: 12,
    marginBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start'
  } as ViewStyle,

  FilterContainer: {
    width: 160,
    height: 32,
    borderWidth: 1,
    borderColor: colors.palette.black11,
    backgroundColor: colors.modalHeaderBackgroundColor,
    borderRadius: 6,
    marginHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  FilterText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,

  ArrowStyle: {
    transform: [{ rotate: '-90deg' }],
    marginLeft: 4,
  } as ViewStyle,

  DescText: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.palette.white
  } as TextStyle,
})
