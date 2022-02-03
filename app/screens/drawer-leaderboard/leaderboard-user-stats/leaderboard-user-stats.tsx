import React, { FunctionComponent } from 'react'
import { FlatList, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'

import { CustomImage, CustomImageBackground, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'

import { LeaderboardDetails } from './components/leaderboard-winning-details/leaderboard-winning-details'

import { styles } from './leaderboard-user-stats.styles'

interface LeaderboardUserStatsProps {}

const LeaderHeader = () => {
  return (
    <View style={styles.LedgerHeaderContainer}>
      <View style={styles.LedgerHeaderTitleContainer}>
        <CustomImage source={images.image_leaderboard_stats_ledger} style={styles.ColumnHeaderImage}/>
        <Text style={styles.HeaderTitle}>Winning Ledger</Text>
      </View>
      <View style={styles.ColumnContainer}>
        <View style={styles.ColumnLeaderboardContainer}>
          <CustomImage source={images.image_leaderboard_stats_trophy} style={styles.ColumnHeaderImage}/>
          <Text style={styles.ColumnHeaderText}>Winning Ledger</Text>
        </View>
        <View style={styles.ColumnPrizeContainer}>
          <CustomImage source={images.image_leaderboard_stats_money} style={styles.ColumnHeaderImage}/>
          <Text style={styles.ColumnHeaderText}>Prize</Text>
        </View>
        <View style={styles.ColumnRankContainer}>
          <CustomImage source={images.image_leaderboard_stats_rank} style={styles.ColumnHeaderImage}/>
          <Text style={styles.ColumnHeaderText}>Rank</Text>
        </View>
      </View>
      <View style={styles.Divider}/>
    </View>
  )
}

const LeaderItem = ({ data }) => {
  const {
    isCash = false,
    prize = 0,
    rank = 0,
    leaderboardName,
    leaderboardDateTime = '17-01-2022 (9am to 12pm)'
  } = data
  return (
    <View style={styles.LedgerItemContainer}>
      <View style={styles.LedgerItemContentContainer}>
        <View style={styles.ColumnLeaderboardContainer}>
          <CustomImage
            source={isCash ? images.image_leaderboard_stats_coin : images.image_leaderboard_stats_lic}
            style={styles.LedgerItemImage}
          />
          <View>
            <Text style={styles.LeaderboardName}>{leaderboardName}</Text>
            <Text style={styles.LeaderboardDateTime}>{leaderboardDateTime}</Text>
            <View style={styles.TagContainer}>
            {
              isCash ? (
                <Text style={styles.CashLeaderboardTag}>Cash Smash</Text>
              ) : (
                <Text style={styles.LicLeaderboardTag}>Loss Insurance</Text>
              )
            }
            </View>
          </View>
        </View>
        <View style={styles.ColumnPrizeContainer}>
          <Text style={styles.PrizeText}>₹ {convertNumberToCommasKLC(prize)}</Text>
        </View>
        <View style={styles.ColumnRankContainer}>
          <Text style={styles.RankText}>{rank}</Text>
        </View>
      </View>
      <View style={styles.Divider}/>
    </View>
  )
}

export const LeaderboardUserStats: FunctionComponent<LeaderboardUserStatsProps> = observer(() => {

  const list = [
    { type: 'details' },
    { type: 'leader-header' },
    { type: '', prize: 1000000, rank: 20, leaderboardName: 'Texas (Micro - 1/2, 2/5, 5/10)', isCash: true },
    { type: '', prize: 1000000, rank: 10, leaderboardName: 'Texas (Micro - 1/2, 2/5, 5/10)', isCash: false },
  ]

  const renderItem = ({ item }) => {
    if (item.type === 'details') {
      return (<LeaderboardDetails/>)
    } else if (item.type === 'leader-header') {
      return (<LeaderHeader/>)
    } else {
      return (<LeaderItem data={item}/>)
    }
  }

  return (
    <CustomImageBackground style={styles.Container} source={images.image_leaderboard_stats_background}>
      <ScreenHeader title={'My leaderboard winnings'}/>
      <FlatList
        stickyHeaderIndices={[1]}
        data={list}
        renderItem={renderItem}
      />
    </CustomImageBackground>
  )
})
