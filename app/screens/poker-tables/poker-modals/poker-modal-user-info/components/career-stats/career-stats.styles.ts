import { colors, fonts } from '@theme'
import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { STATS_CONTAINER_HEIGHT } from '../../poker-modal-user-info.styles'

export const styles = StyleSheet.create({
  TournamentStatisticContainer: {
    height: STATS_CONTAINER_HEIGHT
  } as ViewStyle,

  FiltersRow: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  } as ViewStyle,

  SkillScoreOuterContainer: {
    alignItems: 'center',
    flexDirection: 'row'
  } as ViewStyle,

  SkillScoreContentContainer: {
    marginLeft: 8,
    backgroundColor: colors.palette.blue0F12,
    borderRadius: 100,
    paddingVertical: 6,
    paddingLeft: 24,
    paddingRight: 16
  } as ViewStyle,

  SkillScoreLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  } as ViewStyle,

  SkillScoreLabel: {
    color: colors.palette.white,
    fontSize: 12,
    fontFamily: fonts.semibold
  } as TextStyle,

  SkillScoreSubLabel: {
    color: colors.sideDrawerLabelColorV2,
    fontSize: 9,
    fontFamily: fonts.regular,
    marginTop: 2
  } as TextStyle,

  SkillScoreContainerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 60
  } as ViewStyle,

  SkillScoreTextContainer: {
    paddingVertical: 4,
    paddingHorizontal: 3
  } as TextStyle,

  SkillScoreText: {
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.palette.white
  } as TextStyle,

  Arrow: {
    transform: [{ rotate: '180deg' }]
  } as ViewStyle
})
