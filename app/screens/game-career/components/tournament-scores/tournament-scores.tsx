import { View } from 'react-native'
import React, { FC, memo } from 'react'

import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'
import { useTheme } from '@theme'
import { CustomFastText, CustomImage, CustomShadowedView } from '@components'

import { TournamentScoreProps } from './tournament-score.props'
import { makeStyles } from './tournament-scores.styles'
import { getImage, getLbRankImage } from '@assets'

const TicketPrize: FC = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  return (
    <View style={styles.PrizeContainer}>
      <CustomFastText style={styles.PrizeLabel}>Prize:</CustomFastText>
      <CustomImage source={getImage('tournament_icon_satellite')} style={styles.PrizeImage} />
      <CustomFastText style={styles.PrizeTicket}>Ticket</CustomFastText>
    </View>
  )
}

interface IRankProps {
  rank: number
}
const Rank = memo((props: IRankProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const { rank } = props

  if ([1, 2, 3].includes(rank)) {
    return <CustomImage source={getLbRankImage(rank)} style={styles.RankImage} resizeMode={'contain'} />
  }

  return (
    <CustomFastText style={[styles.RankText, String(rank).length > 2 && styles.RankTextSmall]} numberOfLines={1}>{rank}</CustomFastText>
  )
})

export const TournamentScore: React.FunctionComponent<TournamentScoreProps> = (props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const {
    rank,
    tournamentName,
    prizeCoinTypeId,
    prize,
    date
  } = props

  return (
    <CustomShadowedView style={styles.ListItemContainer}>
      <View style={styles.RankContainer}>
        <Rank rank={Number(rank)}/>
        <CustomFastText style={styles.RankLabel}>Rank</CustomFastText>
      </View>
      <View style={styles.NameContainer}>
        <View style={styles.NameDateContainer}>
          <CustomFastText style={styles.TournamentName} numberOfLines={1} ellipsizeMode={'tail'}>{tournamentName}</CustomFastText>
          <CustomFastText style={styles.Date}>
            {formatDate(date, DATE_FORMAT.Do_MMM_YYYY)}
          </CustomFastText>
        </View>
        <View style={styles.Divider} />
        {
          prizeCoinTypeId === 8
            ? <TicketPrize />
            : <View style={styles.PrizeContainer}>
              <CustomImage source={images.image_games_tournament_entry} style={styles.PrizeImage} />
              <CustomFastText style={styles.Prize}>
                {'\u20B9'}{convertNumberToCommasKLC(prize, false, true)}{}
              </CustomFastText>
            </View>
        }
      </View>
    </CustomShadowedView>
  )
}
