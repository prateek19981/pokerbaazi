import React, { useCallback, useState, useRef } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { convertNumberToCommasKLC, deeplinkNavigate, Device, images } from '@utils'
import { View, Text, FlatList, TouchableOpacity } from 'react-native'
import { observer } from 'mobx-react-lite'
import { CustomImage, ScreenHeader, CardView, LoadProgress } from '@components'
import { styles } from './leaderboard.style'
import FastImage from 'react-native-fast-image'
import { useNavigation } from '@react-navigation/core'
import LeaderBoardOne from '../../drawer-leaderboard/assets/winner-one-icon.svg'
import LeaderBoardTwo from '../../drawer-leaderboard/assets/winner-two-icon.svg'
import LeaderBoardThree from '../../drawer-leaderboard/assets/winner-three-icon.svg'
import { useStores } from '@models'
import { colors, fonts } from '@theme'

const cashGamesBuyInIcon = images['image_cash_games_buyIn_icon']
const ITEM_HEIGHT = 125

export interface SpecialSeriesLeaderboardProps {}

export const Leaderboard: React.FunctionComponent<SpecialSeriesLeaderboardProps> = observer(() => {
  const store = useStores()
  const navigation = useNavigation()
  const { tabsInfo, isLoading } = store.PokerSpecialSeriesStore
  const leaderboard = tabsInfo?.leaderboard
  const checkCurentRanking = () => {
    deeplinkNavigate(navigation, leaderboard.primaryCTA?.deeplinkParams, true)
  }

  const renderItem = useCallback((item, index) => {
    return (
      <View style={styles.ItemContainer}>
        <CardView>
          <View style={styles.SecondCardContainer}>
            <Text style={styles.Rank}>#{item.rank}</Text>
            <View style={styles.CashGameView}>
              <CustomImage style={styles.CashGameIcon} source={cashGamesBuyInIcon} />
              <Text style={styles.Rank}>
                {'\u20B9'}
                {convertNumberToCommasKLC(item.prize)}
              </Text>
            </View>
          </View>
        </CardView>
      </View>
    )
  }, [])
  const getItemLayout = (data, index) => {
    return { length: ITEM_HEIGHT, offset: ITEM_HEIGHT * index, index }
  }
  const ListHeaderComponent = () => <View style={styles.ListHeader} />
  const badgesRank = [1, 2, 3]
  const badgeRankData = leaderboard?.users.filter(a => badgesRank.includes(a.rank)) || []
  if (!leaderboard && !isLoading) {
    return (
      <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
        <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      </SafeAreaView>
    )
  }
  return (
    <SafeAreaView style={styles.Container} edges={Device.isIOS ? ['left'] : []}>
      <ScreenHeader containerStyle={styles.ScreenHeader} title={''} />
      {isLoading ? (
        <LoadProgress visible />
      ) : (
        <>
          {leaderboard?.mainBannerUri && (
            <CustomImage
              resizeMode={FastImage.resizeMode.contain}
              style={styles.MainBanner}
              source={{ uri: leaderboard.mainBannerUri }}
            />
          )}
          <View style={styles.LeaderBoardBadgeContainer}>
            <View style={styles.BadgeWrapper}>
              <LeaderBoardTwo height={ Device.screenHeight / 5} />
              <Text style={styles.PrizeValue}>
                {'\u20B9'}
                {convertNumberToCommasKLC(badgeRankData?.[1].prize || 0)}
              </Text>
            </View>
            <View style={styles.BadgeWrapper}>
              <LeaderBoardOne height={ Device.screenHeight / 5} style={styles.MiddleBadge} />
              <Text style={[styles.PrizeValue, styles.MiddleBadgeText]}>
                {'\u20B9'}
                {convertNumberToCommasKLC(badgeRankData?.[0].prize || 0)}
              </Text>
            </View>
            <View style={styles.BadgeWrapper}>
              <LeaderBoardThree height={ Device.screenHeight / 5} />
              <Text style={styles.PrizeValue}>
                {'\u20B9'}
                {convertNumberToCommasKLC(badgeRankData?.[2].prize || 0)}
              </Text>
            </View>
          </View>
          <View style={{ flex: 1 }}>
            <View style={styles.HeaderView}>
              <Text style={styles.HeaderTitle}>Rank</Text>
              <Text style={styles.HeaderTitle}>Prize</Text>
            </View>
            <FlatList
              data={leaderboard?.users || []}
              ListHeaderComponent={ListHeaderComponent}
              renderItem={({ item, index }) => renderItem(item, index)}
              keyExtractor={(item, index) => String(index)}
              contentContainerStyle={styles.FlatListContentContainer}
              getItemLayout={getItemLayout}
              maxToRenderPerBatch={20}
              windowSize={50}
              ListEmptyComponent={
                <View style={styles.EmptyList}>
                  <Text style={styles.TextCaption}>Currently no leaderboad data available</Text>
                </View>
              }
            />
            {leaderboard.primaryCTA?.deeplinkParams && (
              <TouchableOpacity
                onPress={checkCurentRanking}
                disabled={!leaderboard.primaryCTA?.primaryCTAAvailable}
                style={[styles.Button, leaderboard.primaryCTA?.primaryCTAAvailable && styles.ActiveButton]}
                activeOpacity={0.5}
              >
                <Text
                  style={[styles.ButtonText, leaderboard.primaryCTA?.primaryCTAAvailable && styles.ActiveButtonText]}
                >
                  {leaderboard.primaryCTA?.primaryCTATitle}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </>
      )}
    </SafeAreaView>
  )
})
