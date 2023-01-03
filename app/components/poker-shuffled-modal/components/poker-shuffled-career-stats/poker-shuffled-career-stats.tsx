import React from 'react'
import { View } from 'react-native'

import { images, convertNumberToCommasKLC } from '@utils'
import { colors } from '@theme'
import { useStores } from '@models'

import { PokerShuffledUnderline } from '../poker-shuffled-underline'
import { CustomText } from '../../../custom-native-components'
import { CustomFastImage } from '../../../custom-fast-image'

import { styles } from './poker-shuffled-career-stats.styles'

const StatsItem = ({ icon, title, value }) => {
  return (
    <View style={styles.StatsItemContainer}>
      <CustomFastImage source={icon} style={styles.StatsImage} />
      <CustomText style={styles.HighlightedText}>{String(value)}</CustomText>
      <CustomText style={styles.NormalText}> {title}</CustomText>
    </View>
  )
}
export const PokerShuffledCareerStats = () => {

  const store = useStores()
  const { careerStatsTourney } = store.PokerShuffledStore

  const stats = [
    { key: 'tournament-played', icon: images.poker_shuffled_tourney_played, title: 'Played', value: convertNumberToCommasKLC(careerStatsTourney.tourneyPlayedCount, false, true) },
    { key: 'tournament-cashed', icon: images.poker_shuffled_tourney_cashed, title: 'In The Money', value: convertNumberToCommasKLC(careerStatsTourney.tourneyCashedCount, false, true) },
    { key: 'tournament-won', icon: images.poker_shuffled_tourney_won, title: 'Rank 1', value: `${convertNumberToCommasKLC(careerStatsTourney.tourneyWonCount, false, true)}` },
    { key: 'total-cash', icon: images.poker_shuffled_tourney_total_cashes, title: 'Winnings', value: `₹${convertNumberToCommasKLC(careerStatsTourney.tourneyWonAmount, false, true)}` },
  ]

  return (
    <View style={styles.Container} pointerEvents={'none'}>
      <CustomFastImage style={styles.BackgroundImage} resizeMode={'cover'} source={images.poker_shuffled_background_diamonds} />

      <CustomText style={styles.HeaderText}>TOURNAMENT STATS 2022</CustomText>
      <CustomText style={styles.NoteText}>*All formats including Sit & Go</CustomText>

      <PokerShuffledUnderline icon={'diamond'} color={colors.palette.yellow0A}/>

      <View style={styles.StatsContainer}>
        {stats.map((item) => (<StatsItem key={item.key} {...item} />))}
      </View>
    </View>
  )
}
