import React, { useCallback, useEffect, useState } from 'react'
import { FlatList, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { withRepeat, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { ScreenHeader } from '@components'
import { useStores } from '@models'
import { CASH_LEADERBOARD_TABS, LeaderboardGameType, MY_LEADERBOARD_LOADER_COLORS, STAKE_TYPES } from '@constants'

import { styles } from './all-leaderboards.styles'
import { FloatingRedirection } from '../components/floating-redirection'
import { CurrentPromotion } from '../components/current-promotion/current-promotion'
import { GenericLoader } from '../components/generic-loader/generic-loader'
import LeaderboardEmptyComponent from '../components/empty-leaderboard/empty-leaderboard'
import { TRACK_EVENTS, trackEventCleverTap } from '@utils'

interface AllLeaderboardsProp {
  route:any
}

export const AllLeaderboards: React.FunctionComponent<AllLeaderboardsProp> = observer((props) => {
  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setIsLoading] = useState(true)
  const animatedValue = useSharedValue(0)

  const { filteredPromotions, filteredStakes, filterDetails } = store.LeaderboardStore

  const animatedStakeStyle = useAnimatedStyle(() => {
    return {
      opacity: animatedValue.value
    }
  })

  const animateLabelStyle = useAnimatedStyle(() => {
    return {
      opacity: 1 - animatedValue.value
    }
  })

  const animateStakeChips = () => {
    animatedValue.value = 0
    animatedValue.value = withRepeat(withTiming(1, { duration: 2000, }), -1, true)
  }

  const fetchLeaderboardData = async () => {
    setIsLoading(true)
    await store.LeaderboardStore.fetchLeaderboardData(LeaderboardGameType.CashLeaderboard)
    setIsLoading(false)
  }

  useEffect(() => {
    fetchLeaderboardData()
    animateStakeChips()
    return () => {
      store.LeaderboardStore.filterDetails.clearFilters()
    }
  }, [])

  const onStakeSelection = (stake, promotionIndex) => {
    const gameType = props?.route?.params?.gameType || ''
    const promotion = filteredPromotions[promotionIndex]
    trackEventCleverTap(TRACK_EVENTS.LEADERBOARD_STAKES_CLICKED, store.AuthStore, { stake: stake.name, leaderboard_game_type: gameType, prize: promotion.promotionPrizePool }, true)
    const filters = {
      ...filterDetails.filterData,
      blindsMicro: stake.name === STAKE_TYPES.MICRO,
      blindsLow: stake.name === STAKE_TYPES.LOW,
      blindsMid: stake.name === STAKE_TYPES.MID,
      blindsHigh: stake.name === STAKE_TYPES.HIGH,
      blindsVip: stake.name === STAKE_TYPES.VIP,
    }

    store.LeaderboardStore.filterDetails.applyFilter(filters)

    let headerTitle = gameType === CASH_LEADERBOARD_TABS.holdem.name ? `Hold'em - ` : `PLO - `
    headerTitle = headerTitle + stake?.label

    store.LeaderboardStore.filterDetails.updateSelectedPromotion(promotionIndex, promotion.promotionType)
    navigation.navigate('CashLeaderboardListing', {
      ...props?.route.params,
      promotionIcon: promotion.promotionIcon,
      promotionPrize: promotion.promotionPrizePool,
      promotionTitle: promotion.promotionName,
      promotionType: promotion.promotionType,
      promotionDescription: promotion?.promotionDesc,
      selectedPromotionIndex: promotionIndex,
      title: headerTitle
    })
  }

  const renderItem = useCallback(({ item, index }) => {
    if (item) return (
      <CurrentPromotion
        data={item}
        containerStyle={styles.ItemContainer}
        title={item.promotionName}
        icon={item.promotionIcon}
        prize={item.promotionPrizePool}
        subTitle={item?.promotionDesc || ''}
        stakes={filteredStakes}
        animatedStyles={{ stake: animatedStakeStyle, label: animateLabelStyle }}
        onStakeSelection={onStakeSelection}
        promotionIndex={index}
      />
    )
  }, [filteredPromotions])

  console.log("PROMO : ", filteredPromotions)

  return (
    <View style={styles.Container}>
      <ScreenHeader title="All Leaderboards" containerStyle={styles.HeaderContainer} />
      <View style={styles.FlatListContainer}>
        {isLoading ? (
          <GenericLoader colors={MY_LEADERBOARD_LOADER_COLORS} />
        ) : (
          <>
            <FlatList data={filteredPromotions}
              keyExtractor={(item, index) => index.toString()}
              renderItem={renderItem}
              ListEmptyComponent={() => <LeaderboardEmptyComponent type={LeaderboardGameType.CashLeaderboard}/>}
            />
            <FloatingRedirection type={'cash'} animated={true}/>
          </>
        )}
      </View>
    </View>
  )
})
