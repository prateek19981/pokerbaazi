import React, { memo } from 'react'
import { CareerStatsInfo, CareerStatsProps } from './career-stats.props'
import { styles } from './career-stats.styles'
import { View } from 'react-native'
import { CustomFastText, CustomImage } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'

export const CareerStats = memo((props: CareerStatsProps) => {

  const { careerData } = props

  return (
    <View style={styles.TournamentStatisticContainer}>
      {
        CareerStatsInfo.map((row, rowIndex) => {
          return (
            <View key={rowIndex} style={[styles.InfoDataRowWrapper, rowIndex !== 0 && styles.TopBorder]}>
              {
                row.map((item, index) => {
                  const value = careerData ? (careerData[item.key] || 0) : 0
                  const finalValue = `${item.preFix}${convertNumberToCommasKLC(value, false, true)}`
                  return (
                    <View key={index} style={[styles.DataItemContainer, index !== 0 && styles.LeftBorder]}>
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
