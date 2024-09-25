import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from 'react-native'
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
    paddingBottom: 0
  } as ViewStyle,

  EmptyImageStyle: {
    height: 120,
    width: 120,
    marginTop: 0
  },

  EmptyTextStyle: {
    marginTop: 6
  } as TextStyle,

  TournamentScoreContainer: {
    flex: 1,
    marginHorizontal: 16,
    flexDirection: 'row',
    paddingVertical: 8,
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderBottomColor: colors.sideDrawerSeparatorColorV2
  } as ViewStyle,

  TournamentRankContainer: {
    width: 44,
    height: 44,
    borderRadius: 6,
    backgroundColor: colors.sideDrawerBackgroundColorV2,
    justifyContent: 'center',
    alignItems: 'center'
  } as ViewStyle,

  TournamentScoreNameDateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
    marginHorizontal: 6
  } as ViewStyle,

  TournamentScorePrizeContainer: {
    width: 74,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center'
  } as ViewStyle,

  TournamentRankImage: {
    width: 22,
    height: 22
  } as ImageStyle,

  TournamentRankValueText: {
    color: colors.palette.orange,
    fontSize: 15,
    fontFamily: fonts.semibold,
    marginTop: -1
  } as TextStyle,

  TournamentRankLabelText: {
    color: colors.sideDrawerLabelColorV2,
    fontSize: 10,
    fontFamily: fonts.medium
  } as TextStyle,

  TournamentDateText: {
    color: colors.sideDrawerLabelColorV2,
    fontSize: 10,
    marginTop: 4,
    fontFamily: fonts.medium
  } as TextStyle,

  TournamentNameText: {
    color: colors.palette.white,
    fontFamily: fonts.medium,
    fontSize: 11
  } as TextStyle,

  TournamentPrizeText: {
    color: colors.palette.white,
    fontFamily: fonts.semibold,
    fontSize: 13,
    marginLeft: 4
  } as TextStyle,

  TournamentPrizeImage: {
    width: 14,
    height: 14
  } as ImageStyle

})
