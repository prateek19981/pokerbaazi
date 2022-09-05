import { View } from 'react-native'
import React from 'react'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { useTheme } from '@theme'

import { CardView } from '../../card-view'
import { CustomImage, CustomText } from '../../custom-native-components'

import { TournamentScoreProps } from './tournament-score.props'
import { makeStyles } from './tournament-scores.styles'

export const TournamentScore: React.FunctionComponent<TournamentScoreProps> = (props,) => {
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
      <CustomText style={styles.PrizeLabel}>Prize:</CustomText>
      <CustomImage source={images['image_ticket_icon']} style={styles.PrizeImage} />
      <CustomText style={styles.PrizeTicket}>Ticket</CustomText>
    </View>
  )

  return (
    <CardView style={styles.ListItemContainer}>
      <View style={styles.RankContainer}>
        <CustomText style={[styles.RankText, rank.toString().length > 2 && styles.RankTextSmall]}>{rank}</CustomText>
        <CustomText style={styles.RankLabel}>Rank</CustomText>
      </View>
      <View style={styles.NameContainer}>
        <CustomText style={styles.TournamentName} numberOfLines={1}>{tournamentName}</CustomText>
        {
          prizeCoinTypeId === 8
            ? <TicketPrize />
            : <View style={styles.PrizeContainer}>
              <CustomText style={styles.PrizeLabel}>Prize:</CustomText>
              <CustomImage source={images['image_cash']} style={styles.PrizeImage} />
              <CustomText style={styles.Prize}>
                {'\u20B9'}{convertNumberToCommasKLC(prize, false, true)}{}
              </CustomText>
            </View>
        }
      </View>
      <View style={styles.DateContainer}>
        <CustomText style={styles.Date}>{formatDate(date, DATE_FORMAT.Do_MMM_YYYY)}</CustomText>
      </View>
    </CardView>
  )
}
