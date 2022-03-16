import React, { useMemo, useRef } from 'react'
import { View, Text, ScrollView, FlatList } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { CardView, CustomImage, LoadProgress } from '@components'
import { convertNumberToCommasKLC, DATE_FORMAT, formatDate, images } from '@utils'

import { styles } from './career-styles'
import Medal from '../../assets/medal.svg'
import Trophy from '../../assets/trophy.svg'
import Cup from '../../assets/cup.svg'

interface CareerProps {
  userId: number
}

export const Career: React.FunctionComponent<CareerProps> = observer((props) => {
  const { userId } = props
  const store = useStores()
  const { userData, isUserDetailLoading, fetchUserDetails } = store.WinnersStore
  const { totalWinnings, tournamentsWon, tournamentsCashed, tournamentsPlayed, recentActivities, topScores } = userData

  useMemo(() => {
    fetchUserDetails('LobbyWinnersModal', userId)
  }, [userId])

  const statsInfo = [
    [
      { value: totalWinnings, title: 'Total cashes', img: images['image_cash'], isAmount: true },
      { value: tournamentsWon, title: 'Tournaments won', svg: Medal }
    ],
    [
      { value: tournamentsCashed, title: 'Tournaments cashed', svg: Trophy },
      { value: tournamentsPlayed, title: 'Tournaments played', svg: Cup }
    ],
  ]

  const itemSeparator = useRef(() => <View style={{ width: 24 }} />).current
  const topScoresKeyExtractor = ({ item, index }) => `top-scores-${index}`
  const recentlyPlayedKeyExtractor = ({ item, index }) => `recently-played-${index}`

  const renderItem = useRef(({ item }) => {
    return (
        <CardView style={styles.ListItemContainer}>
          <View style={styles.RankContainer}>
            <Text style={[styles.RankText, item.rank.toString().length > 2 && styles.RankTextSmall]}>
              {item.rank}
            </Text>
            <Text style={styles.RankLabel}>
              Rank
            </Text>
          </View>
          <View style={styles.NameContainer}>
            <Text style={styles.TournamentName} numberOfLines={1}>
              {item.tournamentName}
            </Text>
            <View style={styles.PrizeContainer}>
              <Text style={styles.PrizeLabel}>Prize:</Text>
              <CustomImage source={images['image_cash']} style={styles.PrizeImage} />
              <Text style={styles.Prize}>
                {'\u20B9'}{convertNumberToCommasKLC(item.prize, false, true)}
              </Text>
            </View>
          </View>
          <View style={styles.DateContainer}>
            <Text style={styles.Date}>
              {formatDate(item.date, DATE_FORMAT.Do_MMM_YYYY)}
            </Text>
          </View>
        </CardView>
    )
  }).current

  if (isUserDetailLoading) {
    return <View style={styles.Container}><LoadProgress visible={true}/></View>
  }

  return (
    <ScrollView style={styles.Container}>
      <View style={styles.StatsContainer}>
        {statsInfo.map((row, rowIndex) => {
          return (
            <View key={rowIndex} style={styles.CardContainer} >
              {row.map((item, index) => {
                const Path = item.svg ? item.svg : item.img
                return (
                  <CardView key={index} style={styles.CardContentContainer} >
                    <View>
                      {item.svg ? <Path width={32} height={32}/> : <CustomImage style={styles.StatusIcon} source={Path}/>}
                    </View>
                    <View style={styles.CardTextContainer}>
                      <Text style={styles.CardQuantity}>{item.isAmount ? '\u20B9' : ''}{convertNumberToCommasKLC(item.value, false, true)}</Text>
                      <Text style={styles.CardTitle}>{item.title}</Text>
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
                <Text style={styles.ScoreTitle}>
                  Top Scores <Text style={styles.ScoreSubText}>(Lifetime)</Text>
                </Text>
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
              {/* <FlatList */}
              {/*  data={topScores} */}
              {/*  renderItem={renderItem} */}
              {/*  horizontal={false} */}
              {/*  ItemSeparatorComponent={itemSeparator} */}
              {/*  showsHorizontalScrollIndicator={false} */}
              {/*  keyExtractor={topScoresKeyExtractor} */}
              {/* /> */}
            </View>
          : null
      }
      {
        recentActivities?.length ? <View style={styles.ClockContainer}>
          <View style={styles.ScoreTitleContainer}>
            <CustomImage source={images['my_career_clock']} style={styles.ImageIcon} />
            <Text style={styles.ScoreTitle}>Recently Played Tournaments</Text>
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
          {/* <FlatList */}
          {/*  data={recentActivities} */}
          {/*  renderItem={renderItem} */}
          {/*  horizontal={false} */}
          {/*  ItemSeparatorComponent={itemSeparator} */}
          {/*  showsHorizontalScrollIndicator={false} */}
          {/*  keyExtractor={recentlyPlayedKeyExtractor} */}
          {/* /> */}
        </View> : null
      }
    </ScrollView>
  )
})
