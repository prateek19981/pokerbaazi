import { getImage, getLbRankImage } from '@assets'
import { DATE_FORMAT } from '@baazi-games/js-common-utils'
import { CustomFastText, CustomImage, CustomImageSource, GenericErrorLottie } from '@components'
import { TournamentScoreInterface } from '@services'
import { convertNumberToCommasKLC, formatDate, images } from '@utils'
import React, { FC, memo, useCallback } from 'react'
import { FlatList, View } from 'react-native'
import { styles } from './tournament-scores.styles'

interface TournamentScoresProps {
  tournamentScores: TournamentScoreInterface[]
}

interface ITournamentData {
  lbRankImage: CustomImageSource | null
  showLbRank: boolean
  isTicketPrize: boolean
  prizeText: string | number
  prizeImage: CustomImageSource
  date: string
}

const getTournamentData = (tournament: TournamentScoreInterface): ITournamentData => {
  const lbRankImage = getLbRankImage(tournament.rank)
  const isTicketPrize = tournament.prizeCoinTypeId === 8
  const date = formatDate(tournament.date, DATE_FORMAT.Do_MMM_YY)

  return {
    lbRankImage,
    showLbRank: [1, 2, 3].includes(tournament.rank || 0) && !!lbRankImage,
    isTicketPrize,
    prizeText: isTicketPrize ? 'Ticket' : `₹${convertNumberToCommasKLC(tournament.prize || 0, true, false, true)}`,
    prizeImage: isTicketPrize ? getImage('tournament_icon_satellite') : images.image_games_tournament_entry,
    date
  }
}

const ListEmptyComponent: FC = () => (
  <GenericErrorLottie
    detail={'No Scores Found'}
    lottieSource={images.image_no_chats}
    isLottie={false}
    isImage={true}
    containerStyle={styles.TournamentEmptyScoresContainer}
    style={styles.EmptyImageStyle}
    errorDetailStyle={styles.EmptyTextStyle}
  />
)

export const TournamentScores = memo((props: TournamentScoresProps) => {

  const { tournamentScores } = props

  const renderItem = useCallback(({ item: tournament }) => {
    const { lbRankImage, showLbRank, prizeText, prizeImage, date } = getTournamentData(tournament)
    return (
      <View style={styles.TournamentScoreContainer}>
        <View style={styles.TournamentRankContainer}>
          {showLbRank
            ? <CustomImage source={lbRankImage} style={styles.TournamentRankImage}/>
            : <CustomFastText style={styles.TournamentRankValueText}>{tournament.rank}</CustomFastText>
          }
          <CustomFastText style={styles.TournamentRankLabelText}>Rank</CustomFastText>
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
  }, [])

  return (
    <FlatList
      data={tournamentScores}
      renderItem={renderItem}
      ListEmptyComponent={ListEmptyComponent}
      style={styles.TournamentScoresContainer}
      horizontal={false}
      showsHorizontalScrollIndicator={false}
      indicatorStyle={'white'}
    />
  )
})
