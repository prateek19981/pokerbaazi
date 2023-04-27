import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { FlatList, RefreshControl, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

import {
  CustomImage,
  CustomImageBackground,
  CustomText,
  GenericErrorLottie,
  LoadProgress,
  ScreenHeader,
} from '@components'
import { convertNumberToCommasKLC, images } from '@utils'

import { LeaderboardDetails } from './components/leaderboard-winning-details/leaderboard-winning-details'

import { makeStyles } from './leaderboard-user-stats.styles'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { LeaderboardGameType, MY_LEADERBOARD_LOADER_COLORS } from '@constants'
import { FloatingRedirection } from '../components/floating-redirection/floating-redirection'
import { GenericLoader } from '../components/generic-loader/generic-loader'

interface LeaderboardUserStatsProps {}

const LeaderHeader = () => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.LedgerHeaderContainer}>
      <View style={styles.LedgerHeaderTitleContainer}>
        <CustomImage source={images.image_leaderboard_stats_ledger} style={styles.ColumnHeaderImage}/>
        <CustomText style={styles.HeaderTitle}>Winning Ledger</CustomText>
      </View>
      <View style={styles.ColumnContainer}>
        <View style={styles.ColumnLeaderboardContainer}>
          <CustomImage source={images.image_leaderboard_stats_trophy} style={styles.ColumnHeaderImage}/>
          <CustomText style={styles.ColumnHeaderText}>Winning Ledger</CustomText>
        </View>
        <View style={styles.ColumnPrizeContainer}>
          <CustomImage source={images.image_leaderboard_stats_money} style={styles.ColumnHeaderImage}/>
          <CustomText style={styles.ColumnHeaderText}>Prize</CustomText>
        </View>
        <View style={styles.ColumnRankContainer}>
          <CustomImage source={images.image_leaderboard_stats_rank} style={styles.ColumnHeaderImage}/>
          <CustomText style={styles.ColumnHeaderText}>Rank</CustomText>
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
            <CustomText style={styles.LeaderboardName}>{name}</CustomText>
            <CustomText style={styles.LeaderboardDateTime}>{dateTime}</CustomText>
            <View style={styles.TagContainer}>
            {
              isCash ? (
                <CustomText style={styles.CashLeaderboardTag}>{gameType}</CustomText>
              ) : (
                <CustomText style={styles.LicLeaderboardTag}>{gameType}</CustomText>
              )
            }
            </View>
          </View>
        </View>
        <View style={styles.ColumnPrizeContainer}>
          <CustomText style={styles.PrizeText}>₹ {convertNumberToCommasKLC(prize)}</CustomText>
        </View>
        <View style={styles.ColumnRankContainer}>
          <CustomText style={styles.RankText}>{rank}</CustomText>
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
    await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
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
      <ScreenHeader title={'My Leaderboard Winnings'}/>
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
      {isLoading ? <GenericLoader colors={MY_LEADERBOARD_LOADER_COLORS} /> : null}
      <FloatingRedirection type={'cash'} isBottomTab={true} goBackRoute={'Leaderboards'}/>
    </CustomImageBackground>
  )
})
