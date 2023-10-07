import React, { useEffect, useRef } from 'react'
import { ScrollView, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { useStores } from '@models'
import { CardView, CustomImage, CustomText, LoadProgress, TournamentScore } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'
import { useTheme } from '@theme'

import Medal from '../../assets/medal.svg'
import Trophy from '../../assets/trophy.svg'
import Cup from '../../assets/cup.svg'

import { makeStyles } from './career.styles'

interface CareerProps {
  userId: number
}

export const Career: React.FunctionComponent<CareerProps> = observer((props) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const store = useStores()

  const { userId } = props

  useEffect(() => {
    store.WinnersStore.fetchWinnerDetails([userId], ['top_scores', 'recent_activities', 'tournament_lifetime_details'], false)
  }, [userId])

  const { winnersData, defaultWinnerData, isUserDetailLoading } = store.WinnersStore
  const { totalWinnings, tournamentsWon, tournamentsCashed, tournamentsPlayed, recentActivities, topScores } = winnersData[userId] || defaultWinnerData

  const statsInfo = [
    [
      { value: totalWinnings, title: 'Total cashes', img: images.image_games_tournament_entry, isAmount: true },
      { value: tournamentsWon, title: 'Tournaments won', img: images.image_nps_gold_icon }
    ],
    [
      { value: tournamentsCashed, title: 'Tournaments cashed', img: images.image_games_chip },
      { value: tournamentsPlayed, title: 'Tournaments played', img: images.image_tournament_icon }
    ],
  ]

  const renderItem = useRef(({ item }) => {
    return (
        <TournamentScore
          rank={item.rank}
          tournamentName={item.tournamentName}
          prizeCoinTypeId={item.prizeCoinTypeId}
          prize={item.prize}
          date={item.date}
        />
    )
  }).current

  if (isUserDetailLoading) {
    return <LoadProgress visible={true} containerStyle={styles.AbsoluteCenter}/>
  }

  return (
    <ScrollView style={styles.Container}>
      <View style={styles.StatsContainer}>
        {statsInfo.map((row, rowIndex) => {
          return (
            <View key={rowIndex} style={styles.CardContainer} >
              {row.map((item, index) => {
                return (
                  <CardView key={index} style={styles.CardContentContainer} >
                    <CustomImage style={styles.StatusIcon} source={item.img} />
                    <View style={styles.CardTextContainer}>
                      <CustomText style={styles.CardQuantity}>{item.isAmount ? '\u20B9' : ''}{convertNumberToCommasKLC(item.value, false, true)}</CustomText>
                      <CustomText style={styles.CardTitle}>{item.title}</CustomText>
                    </View>
                  </CardView>
                )
              })}
            </View>
          )
        })}
      </View>
      {
        topScores?.length
          ? <View style={styles.ScoreContainer}>
              <View style={styles.ScoreTitleContainer}>
                <CustomImage source={images['my_career_score']} style={styles.ImageIcon} />
                <CustomText style={styles.ScoreTitle}>
                  Top Scores <CustomText style={styles.ScoreSubText}>(Lifetime)</CustomText>
                </CustomText>
              </View>
              {
                topScores.map((item, index) => {
                  return (
                    <View style={{ }} key={`top-scores-${String(index)}`}>
                      {renderItem({ item })}
                    </View>
                  )
                })
              }
            </View>
          : null
      }
      {
        recentActivities?.length ? <View style={styles.ClockContainer}>
          <View style={styles.ScoreTitleContainer}>
            <CustomImage source={images['my_career_clock']} style={styles.ImageIcon} />
            <CustomText style={styles.ScoreTitle}>Recently Played Tournaments</CustomText>
          </View>
          {
            recentActivities.map((item, index) => {
              return (
                <View style={{ }} key={`recent-scores-${String(index)}`}>
                  {renderItem({ item })}
                </View>
              )
            })
          }
        </View> : null
      }
      <View style={styles.PoweredByContainer}>
        <CustomText style={styles.PoweredByText}>Powered By PokerShots</CustomText>
      </View>
    </ScrollView>
  )
})
