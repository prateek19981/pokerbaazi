import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { FlatList, RefreshControl, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import { CustomImage, CustomImageBackground, GenericErrorLottie, LoadProgress, ScreenHeader } from '@components'
import { convertNumberToCommasKLC, images } from '@utils'

import { LeaderboardDetails } from './components/leaderboard-winning-details/leaderboard-winning-details'

import { makeStyles } from './leaderboard-user-stats.styles'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { LeaderboardGameType } from '@constants'

interface LeaderboardUserStatsProps {}

const LeaderHeader = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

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

const LedgerItem = ({ data }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const { isCash, prize, rank, name, dateTime, gameType } = data

  return (
    <View style={styles.LedgerItemContainer}>
      <View style={styles.LedgerItemContentContainer}>
        <View style={styles.ColumnLeaderboardContainer}>
          <CustomImage
            source={isCash ? images.image_leaderboard_stats_coin : images.image_leaderboard_stats_lic}
            style={styles.LedgerItemImage}
          />
          <View style={styles.LeaderboardNameContainer}>
            <Text style={styles.LeaderboardName}>{name}</Text>
            <Text style={styles.LeaderboardDateTime}>{dateTime}</Text>
            <View style={styles.TagContainer}>
            {
              isCash ? (
                <Text style={styles.CashLeaderboardTag}>{gameType}</Text>
              ) : (
                <Text style={styles.LicLeaderboardTag}>{gameType}</Text>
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

const EmptyListItem = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const navigation = useNavigation()
  return (
    <GenericErrorLottie
      containerStyle={styles.EmptyViewContainer}
      isLottie={true}
      lottieSource={require('./assets/empty-list.json')}
      detail={'No leaderboard winnings. \nPlay, earn and check out your daily winnings.'}
      actionText={'All Cash Promotions'}
      onPress={() => navigation.navigate('Leaderboards')}
    />
  )
}
export const LeaderboardUserStats: FunctionComponent<LeaderboardUserStatsProps> = observer(() => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const store = useStores()

  const { list = [], totalRecords = 0 } = store.LeaderboardStore.winningLedger
  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setLoading] = useState(true)

  const data = [{ type: 'details' }]
  if (list?.length) {
    data.push({ type: 'leader-header' }, ...list)
  } else if (!isLoading) {
    data.push({ type: 'empty-list' })
  }

  const getLeaderboardWinningDetails = useRef(async () => {
    setLoading(true)
    await store.LeaderboardStore.getLeaderboardWinningLedger(0)
    await store.LeaderboardStore.getUserLeaderboardEarningsDetails()
    await store.LeaderboardStore.fetchLeaderboardData('My leaderboard winnings', LeaderboardGameType.Cash)
    setLoading(false)
  }).current

  const loadMoreLeaderboardWinningDetails = () => {
    if (totalRecords && (list?.length < totalRecords)) {
      store.LeaderboardStore.getLeaderboardWinningLedger(1)
    }
  }

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await getLeaderboardWinningDetails()
    setRefreshing(false)
  }).current

  const renderItem = useRef(({ item }) => {
    if (item.type === 'details') {
      return (<LeaderboardDetails />)
    } else if (item.type === 'leader-header') {
      return (<LeaderHeader/>)
    } else if (item.type === 'empty-list') {
      return (<EmptyListItem />)
    } else {
      return (<LedgerItem data={item}/>)
    }
  }).current

  useEffect(() => {
    getLeaderboardWinningDetails()
  }, [])

  return (
    <CustomImageBackground style={styles.Container} source={images.image_leaderboard_stats_background}>
      <ScreenHeader title={'My leaderboard winnings'}/>
      <FlatList
        keyExtractor={(_, index) => `ledger-item-${index}`}
        stickyHeaderIndices={[1]}
        removeClippedSubviews={false}
        data={data}
        refreshing={isRefreshing}
        refreshControl={<RefreshControl refreshing={isRefreshing} tintColor={colors.palette.white}/>}
        renderItem={renderItem}
        onEndReached={loadMoreLeaderboardWinningDetails}
        onRefresh={onRefresh}
        ListFooterComponent={list?.length ? <View style={styles.ListFooter}/> : null}
      />
      {isLoading ? <View style={styles.LoaderContainer}><LoadProgress /></View> : null}
    </CustomImageBackground>
  )
})
