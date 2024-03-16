import React, { memo } from 'react'
import { styles } from './tournament-scores.styles'
import { ScrollView, View } from 'react-native'
import { CustomFastText, CustomImage } from '@components'
import { TournamentScoreInterface } from '@models'
import { convertNumberToCommasKLC, formatDate, images } from '@utils'
import { getLbRankImage } from '../user-info'

interface TournamentScoresProps {
  tournamentScores: TournamentScoreInterface[]
}

const getTournamentData = (tournament: TournamentScoreInterface) => {
  const lbRankImage = getLbRankImage(tournament.rank || 0)
  const isTicketPrize = tournament.prizeCoinTypeId === 8
  const date = formatDate(tournament.date, 'Do MMM, YYYY')

  return {
    lbRankImage,
    showLbRank: [1, 2, 3].includes(tournament.rank || 0) && lbRankImage,
    isTicketPrize,
    prizeText: isTicketPrize ? 'Ticket' : convertNumberToCommasKLC(tournament.prize || 0, true, false, true),
    prizeImage: isTicketPrize ? images.image_satellite_icon : images.image_games_tournament_entry,
    date,
    key: `tournament-score-${tournament.date}-${tournament.tournamentName}-${tournament.rank}-${tournament.prize}`
  }
}

export const TournamentScores = memo((props: TournamentScoresProps) => {

  const { tournamentScores } = props

  return (
    <ScrollView style={styles.TournamentScoresContainer} horizontal={false} showsHorizontalScrollIndicator={true} indicatorStyle={'white'}>
      {
        tournamentScores.map(tournament => {
          const { lbRankImage, showLbRank, prizeText, prizeImage, key, date } = getTournamentData(tournament)
          return (
            <View key={key} style={styles.TournamentScoreContainer}>
              <View style={styles.TournamentRankContainer}>
                {showLbRank
                  ? <CustomImage source={images[lbRankImage]} style={styles.TournamentRankImage}/>
                  : <>
                      <CustomFastText style={styles.TournamentRankValueText}>{tournament.rank}</CustomFastText>
                      <CustomFastText style={styles.TournamentRankLabelText}>Rank</CustomFastText>
                    </>
                }
              </View>
              <View style={styles.TournamentScoreNameDateContainer}>
                <CustomFastText style={styles.TournamentNameText} numberOfLines={1} ellipsizeMode={'tail'}>{tournament.tournamentName}</CustomFastText>
                <CustomFastText style={styles.TournamentDateText}>{date}</CustomFastText>
              </View>
              <View style={styles.TournamentScorePrizeContainer}>
                <CustomImage source={prizeImage} style={styles.TournamentPrizeImage} />
                <CustomFastText style={styles.TournamentPrizeText}>{prizeText}</CustomFastText>
              </View>
            </View>
          )
        })
      }
    </ScrollView>
  )
})
