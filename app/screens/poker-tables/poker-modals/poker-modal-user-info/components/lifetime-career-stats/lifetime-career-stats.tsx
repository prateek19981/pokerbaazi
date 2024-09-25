import { getImage, getLbRankImage } from '@assets'
import { CustomFastText, CustomImage, CustomImageSource } from '@components'
import { UserCareerStatsData } from '@services'
import { convertNumberToCommasKLC, getPercentage } from '@utils'
import React, { FC, memo } from 'react'
import { View } from 'react-native'
import { styles } from './lifetime-career-stats.styles'

export interface LifetimeCareerStatsProps {
  careerData: UserCareerStatsData
}

enum CareerStatsLabel {
  WINNINGS = 'totalWinnings',
  PLAYED = 'tournamentsPlayed',
  CASHED = 'tournamentsCashed',
  WON = 'tournamentsWon',
  FINAL_TABLES = 'finalTables',
  BIGGEST_SCORE = 'biggestScore'
}

interface ICareerStatsInfoItem {
  title: string
  key: CareerStatsLabel
  preFix: string
  image: CustomImageSource | null
}

const CareerStatsInfo: ICareerStatsInfoItem[][] = [
  [
    { title: 'Total Winnings', key: CareerStatsLabel.WINNINGS, preFix: '₹', image: getImage('money_bag_green_icon_24px') },
    { title: 'Biggest Score', key: CareerStatsLabel.BIGGEST_SCORE, preFix: '₹', image: getImage('money_bag_green_icon_24px') }
  ],
  [
    { title: 'Tournaments Played', key: CareerStatsLabel.PLAYED, preFix: '', image: getImage('trophy_yellow_icon_24px') },
    { title: 'Tournaments Cashed', key: CareerStatsLabel.CASHED, preFix: '', image: getImage('money_coins_green_yellow_icon_24px') }
  ],
  [
    { title: 'Final Tables', key: CareerStatsLabel.FINAL_TABLES, preFix: '', image: getImage('table_green_icon_24px') },
    { title: 'Tournaments Won', key: CareerStatsLabel.WON, preFix: '', image: getLbRankImage(1) }
  ]
]

interface ICareerStatValueComponent {
  item: ICareerStatsInfoItem
  careerData: UserCareerStatsData
}

const CareerStatValueComponent: FC<ICareerStatValueComponent> = (props) => {
  const { item, careerData } = props

  const value: number | string = careerData ? careerData[item.key] || 0 : 0
  const finalValue = `${item.preFix}${convertNumberToCommasKLC(value, false, true)}`

  if (item.key === CareerStatsLabel.CASHED) {
    const itmPercent = getPercentage(careerData.tournamentsCashed, careerData.tournamentsPlayed)
    return (
      <CustomFastText style={styles.PercentageText} ellipsizeMode={'tail'}>
        {careerData.tournamentsCashed >= 0 ? `${finalValue}` : '-'}
        <CustomFastText style={[styles.PercentageText, styles.PercentageTextITM]}>
          {itmPercent >= 0 ? ` (${itmPercent}%)` : ''}
        </CustomFastText>
      </CustomFastText>
    )
  }

  return <CustomFastText style={styles.PercentageText}>{finalValue}</CustomFastText>
}

export const LifetimeCareerStats = memo((props: LifetimeCareerStatsProps) => {
  const { careerData } = props

  return (
    <View style={styles.Container}>
      {CareerStatsInfo.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.InfoDataRowWrapper}>
          {row.map((item) => (
            <View key={item.key} style={styles.DataItemContainer}>
              <View style={styles.StatsImageContainer}>
                <CustomImage
                  source={item.image}
                  style={[styles.StatsImage, item.key === CareerStatsLabel.WON ? styles.StatsImageWon : {}]}
                />
              </View>
              <View style={styles.DataContainer}>
                <CareerStatValueComponent item={item} careerData={careerData} />
                <CustomFastText style={styles.CategoryText}>{item.title}</CustomFastText>
              </View>
            </View>
          ))}
        </View>
      ))}
    </View>
  )
})
