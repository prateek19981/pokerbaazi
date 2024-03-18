import { StyleSheet, TextStyle, ViewStyle } from 'react-native'
import { colors, fonts } from '@theme'
import { POPUP_WIDTH } from '../../../constants'

export const styles = StyleSheet.create({

  TournamentScoresContainer: {

  } as ViewStyle,

  TournamentEmptyScoresContainer: {
    width: POPUP_WIDTH,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 0,
  } as ViewStyle,

  EmptyImageStyle: {
    height: 120,
    width: 120,
    marginTop: 0,
  },

  EmptyTextStyle: {
    marginTop: 6
  } as TextStyle,

  TournamentScoreContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingRight: 10,
    paddingVertical: 16,
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: colors.palette.black45,
  } as ViewStyle,

  TournamentRankContainer: {
    width: 60,
    justifyContent: 'center',
    alignItems: 'center',
  } as ViewStyle,

  TournamentScoreNameDateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingRight: 10,
  } as ViewStyle,

  TournamentScorePrizeContainer: {
    width: 82,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
  } as ViewStyle,

  TournamentRankImage: {
    width: 33,
    height: 33
  },

  TournamentRankValueText: {
    color: colors.palette.orange,
    fontSize: 17,
    fontFamily: fonts.semibold,
    marginTop: -1,
  } as TextStyle,

  TournamentRankLabelText: {
    color: colors.palette.grey82,
    fontSize: 11,
    fontFamily: fonts.medium,
  } as TextStyle,

  TournamentDateText: {
    color: colors.palette.grey82,
    fontSize: 11,
    marginTop: 4,
    fontFamily: fonts.medium,
  } as TextStyle,

  TournamentNameText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 13,
  } as TextStyle,

  TournamentPrizeText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 14,
    marginLeft: 4,
  } as TextStyle,

  TournamentPrizeImage: {
    width: 20,
    height: 20,
  },

})
