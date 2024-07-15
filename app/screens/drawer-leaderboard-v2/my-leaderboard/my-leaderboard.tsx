import React, { useMemo, useState, useEffect, useCallback } from 'react'
import { View } from 'react-native'
import { styles } from './my-leaderboard.styles'
import { CustomShimmerPlaceholder, ScreenHeader, ShimmerType } from '@components'
import { MyLeaderboardListFilters, MyLeaderboardProps } from '../types'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { MyEarnings } from '../components/my-earnings/my-earnings'
import { LeaderboardFilters } from '../components/leaderboard-filters/leaderboard-filters'
import { LeaderboardListCard } from '../components/leaderboard-list-card/leaderboard-list-card'
import Animated, { Extrapolation, interpolate, useAnimatedScrollHandler, useAnimatedStyle, useSharedValue } from 'react-native-reanimated'
import { ListEmptyComponent } from '../components/list-empty-component/list-empty-component'
import { getLeaderboardDetails, getTitle } from '../drawer-leaderboard.utils'
import { LeaderboardActiveListCard } from '../components/leaderboard-active-list-card'
import { useNavigation } from '@react-navigation/core'
import { Device, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { HOME_LEADERBOARD_BANNER } from '@constants'
import { FloatingRedirection } from '../../drawer-leaderboard/leaderboard-components'

const FILTER_HEIGHT = 32
const FILTER_WIDTH = 100

const HEADER_MAX_HEIGHT = Device.isAndroid ? 320 : 300
const HEADER_MIN_HEIGHT = 0
const HEADER_SCROLL_DISTANCE = HEADER_MAX_HEIGHT - HEADER_MIN_HEIGHT

export const MyLeaderboard: React.FC<MyLeaderboardProps> = observer(({ route }) => {
  const { params } = route
  const [loading, setLoading] = useState<boolean>(true)
  const [currentList, setCurrentList] = useState<MyLeaderboardListFilters>(MyLeaderboardListFilters.ACTIVE)
  const store = useStores()
  const translateY = useSharedValue(0, true)
  const navigation = useNavigation()

  const {
    userEarningDetails: { totalEarnings, currentDayEarnings, currentMonthEarnings, currentWeekEarnings },
    myRecentLeaderboards,
    myMostLeaderboards,
    myCurrentLeaderboards,
  } = store.LeaderboardStore

  const getLeaderboardWinningDetails = async () => {
    setLoading(true)
    await Promise.all([store.LeaderboardStore.getUserLeaderboardEarningsDetails(), store.LeaderboardStore.fetchMyLeaderboards()])
    setLoading(false)
  }

  useEffect(() => {
    if (params?.navigationFrom === HOME_LEADERBOARD_BANNER || (myCurrentLeaderboards?.length < 1 && typeof totalEarnings !== 'number')) {
      getLeaderboardWinningDetails()
    } else {
      setLoading(false)
    }
  }, [])

  const handleFilter = (title: MyLeaderboardListFilters) => {
    setCurrentList(title)
  }

  const animatedScroll = useAnimatedStyle(() => {
    return {
      transform: [
        {
          translateY: interpolate(
            translateY.value,
            [0, HEADER_SCROLL_DISTANCE],
            [0, -HEADER_MAX_HEIGHT + FILTER_HEIGHT],
            Extrapolation.CLAMP,
          ),
        },
      ],
      marginTop: interpolate(translateY.value, [0, HEADER_SCROLL_DISTANCE], [16, 0], Extrapolation.CLAMP),
    }
  })

  const scrollHandler = useAnimatedScrollHandler((event) => {
    translateY.value = event.contentOffset.y
  })

  const getCurrentList = useMemo(() => {
    switch (currentList) {
      case MyLeaderboardListFilters.ACTIVE:
        return myCurrentLeaderboards
      case MyLeaderboardListFilters.RECENT:
        return myRecentLeaderboards
      case MyLeaderboardListFilters.PREFERRED:
        return myMostLeaderboards
      default:
        return []
    }
  }, [currentList, myCurrentLeaderboards, myRecentLeaderboards, myMostLeaderboards])

  const handlePress = (item) => {
    const { text, isIntervalActive, leaderboardDate, finished = false, isAfterStartTime } = getLeaderboardDetails(item)
    const { stakesGroup = 'micro' } = item
    trackEventCleverTap(
      TRACK_EVENTS.MY_LEADERBOARDS_ITEMS_CLICKED,
      store.AuthStore,
      { stakes: stakesGroup, filter: currentList?.toLowerCase(), lb_name: item?.name },
      true,
    )
    navigation.navigate('LeaderboardInfo', {
      ...item,
      gameFormat: item.gameType,
      gameType: 'cash',
      promotionType: 'myLeaderboard',
      selectedPromotionIndex: 0,
      groupId: item.id,
      startingIn: text,
      isIntervalActive,
      leaderBoardFinished: finished,
      isAfterStartTime,
      stakesGroup,
      leaderboardDate,
    })
  }

  const keyExtractor = (item, index) => `leaderboard-item-${item.id}-${index}`

  const renderItem = useCallback(
    ({ item, index }) => {
      const { prizePool = '', gameType = '', stakesGroup = 'micro', paidPlaces = '', stake, userData } = item
      const { text, interval, eventStartDate, countDownTime } = getLeaderboardDetails(item)

      return (
        <View style={styles.ListCardContainer}>
          {currentList === MyLeaderboardListFilters.ACTIVE ? (
            <LeaderboardActiveListCard
              title={getTitle(item)}
              tooltipText={stake}
              prizePool={prizePool}
              endsIn={countDownTime ? `Ends in ${countDownTime}` : text}
              stakeGroup={stakesGroup}
              interval={interval}
              winnings={userData?.winnings}
              coins={userData?.coins}
              rank={userData?.rank}
              paidPlaces={paidPlaces}
              onPress={() => handlePress(item)}
              tooltipVisible={true}
            />
          ) : (
            <LeaderboardListCard
              isUpcoming={currentList === MyLeaderboardListFilters.PREFERRED}
              prizePool={prizePool}
              gameType={gameType}
              stakesGroup={stakesGroup}
              paidPlaces={paidPlaces}
              stake={stake}
              interval={interval}
              eventStartDate={eventStartDate}
              startsIn={text}
              winnings={userData?.winnings}
              rank={userData?.rank}
              coins={userData?.coins}
              onPress={() => handlePress(item)}
              animate={index < 5}
              tooltipVisible={true}
            />
          )}
        </View>
      )
    },
    [currentList],
  )

  const renderHeader = () => {
    return (
      <Animated.View style={[animatedScroll, styles.Container]}>
        <MyEarnings
          totalEarnings={totalEarnings}
          currentDayEarnings={currentDayEarnings}
          currentMonthEarnings={currentMonthEarnings}
          currentWeekEarnings={currentWeekEarnings}
        />
        <View style={styles.FilterContainer}>
          <LeaderboardFilters
            title={MyLeaderboardListFilters.ACTIVE}
            selected={currentList === MyLeaderboardListFilters.ACTIVE}
            handlePress={handleFilter}
            height={FILTER_HEIGHT}
            width={FILTER_WIDTH}
          />
          <LeaderboardFilters
            title={MyLeaderboardListFilters.RECENT}
            selected={currentList === MyLeaderboardListFilters.RECENT}
            handlePress={handleFilter}
            height={FILTER_HEIGHT}
            width={FILTER_WIDTH}
          />
          <LeaderboardFilters
            title={MyLeaderboardListFilters.PREFERRED}
            selected={currentList === MyLeaderboardListFilters.PREFERRED}
            handlePress={handleFilter}
            height={FILTER_HEIGHT}
            width={FILTER_WIDTH}
          />
        </View>
      </Animated.View>
    )
  }

  return (
    <>
      <ScreenHeader title="My Leaderboard" />
      {loading ? (
        <View style={styles.ListContainer}>
          <CustomShimmerPlaceholder count={1} style={styles.ShimmerEarning} shimmerType={ShimmerType.SHIMMER} />
          <CustomShimmerPlaceholder count={5} style={styles.ShimmerContainer} shimmerType={ShimmerType.SHIMMER} />
        </View>
      ) : (
        <Animated.FlatList
          onScroll={scrollHandler}
          contentContainerStyle={styles.ListContainer}
          data={getCurrentList}
          renderItem={renderItem}
          ListHeaderComponent={renderHeader}
          keyExtractor={keyExtractor}
          ListEmptyComponent={ListEmptyComponent}
          stickyHeaderIndices={[0]}
          initialNumToRender={5}
          bounces={false}
        />
      )}
      <FloatingRedirection type={'cash'} animated={true} />
    </>
  )
})
