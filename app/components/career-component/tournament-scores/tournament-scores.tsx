import { Text, View } from 'react-native'
import React from 'react'
import { makeStyles } from './tournament-scores.styles'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { CardView } from '../../card-view'
import { CustomImage } from '../../custom-image'
import { useTheme } from '@theme'
import { TournamentScoreProps } from './tournament-score.props'

export const TournamentScore: React.FunctionComponent<TournamentScoreProps> = (
  props,
) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    rank,
    tournamentName,
    prizeCoinTypeId,
    prize,
    date
  } = props

  const TicketPrize = () => (
    <View style={styles.PrizeContainer}>
      <Text style={styles.PrizeLabel}>Prize:</Text>
      <CustomImage source={images['image_ticket_icon']} style={styles.PrizeImage} />
      <Text style={styles.PrizeTicket}>
        Ticket
      </Text>
    </View>
  )

  return (
    <CardView style={styles.ListItemContainer}>
      <View style={styles.RankContainer}>
        <Text style={[styles.RankText, rank.toString().length > 2 && styles.RankTextSmall]}>
          {rank}
        </Text>
        <Text style={styles.RankLabel}>
          Rank
        </Text>
      </View>
      <View style={styles.NameContainer}>
        <Text style={styles.TournamentName} numberOfLines={1}>
          {tournamentName}
        </Text>
        {
          prizeCoinTypeId === 8
            ? <TicketPrize />
            : <View style={styles.PrizeContainer}>
              <Text style={styles.PrizeLabel}>Prize:</Text>
              <CustomImage source={images['image_cash']} style={styles.PrizeImage} />
              <Text style={styles.Prize}>
                {'\u20B9'}{convertNumberToCommasKLC(prize, false, true)}{}
              </Text>
            </View>
        }
      </View>
      <View style={styles.DateContainer}>
        <Text style={styles.Date}>
          {formatDate(date, DATE_FORMAT.Do_MMM_YYYY)}
        </Text>
      </View>
    </CardView>
  )
}
