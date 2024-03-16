import React, { memo } from 'react'
import { styles } from './lifetime-career-stats.styles'
import { View } from 'react-native'
import { CustomFastText, CustomImage } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { UserCareerStatsData } from '@models'

export interface LifetimeCareerStatsProps {
  careerData: UserCareerStatsData
}

const CareerStatsInfo = [
  [
    { title: 'Total Winnings', key: 'totalWinnings', preFix: '₹', image: 'image_stats_total_cashes' },
    { title: 'Tournaments Won', key: 'tournamentsWon', preFix: '', image: 'image_info_lb_rank_1' }
  ],
  [
    { title: 'Tournaments Cashed', key: 'tournamentsCashed', preFix: '', image: 'image_stats_tour_cashed' },
    { title: 'Tournaments Played', key: 'tournamentsPlayed', preFix: '', image: 'image_stats_tour_played' }
  ],
]

export const LifetimeCareerStats = memo((props: LifetimeCareerStatsProps) => {

  const { careerData } = props

  return (
    <View style={styles.Container}>
      {
        CareerStatsInfo.map((row, rowIndex) => {
          return (
            <View key={rowIndex} style={styles.InfoDataRowWrapper}>
              {rowIndex !== 0 ? <View style={styles.TopBorder} /> : null}
              {row.map((item, index) => {
                const value = careerData ? (careerData[item.key] || 0) : 0
                const finalValue = `${item.preFix}${convertNumberToCommasKLC(value, false, true)}`
                return (
                  <View key={index} style={styles.DataItemContainer}>
                    {index !== 0 ? <View style={styles.LeftBorder} /> : null}
                    <CustomImage source={images[item.image]} style={styles.StatsImage} />
                    <CustomFastText style={styles.PercentageText}>{finalValue}</CustomFastText>
                    <CustomFastText style={styles.CategoryText}>{item.title}</CustomFastText>
                  </View>
                )
              })
              }
            </View>
          )
        })
      }
    </View>
  )
})
