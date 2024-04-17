import React, { useEffect, useMemo, useRef } from 'react'
import { CustomText, CustomTouchableOpacity, CustomView, Icon, ScreenHeader } from '@components'
import { observer } from 'mobx-react-lite'
import { LeaderboardGameDashboardProps } from './leaderboard-game-dashboard.props'
import { ScrollView, View } from 'react-native'
import { LeaderboardCarousel } from '../components/leaderboard-carousel/leaderboard-carousel'
import { styles } from './leaderboard-game-dashboard.styles'
import { Filter } from '../components/filter'
import { LeaderboardActiveListCard } from '../components/leaderboard-active-list-card'
import { useStores } from '@models'
import { getLeaderboardDetails, getTitle, leaderboardStakeFilters } from '../drawer-leaderboard.utils'
import { LeaderboardListCardScaled } from '../components/leaderboard-list-card-scaled/leaderboard-list-card-scaled'
import { useNavigation } from '@react-navigation/native'
import { getDateDiffInMilliseconds, TRACK_EVENTS, trackEventCleverTap } from '@utils'
import { GAME_TILES } from '@constants'
import { FloatingRedirection } from '../../drawer-leaderboard/leaderboard-components'

export const LeaderboardGameDashboard: React.FC<LeaderboardGameDashboardProps> = observer((props: LeaderboardGameDashboardProps) => {
  const scrollRef = useRef(null)
  const store = useStores()
  const navigation = useNavigation()

  const { gameType } = props.route.params
  const title = `${gameType === GAME_TILES.TEXAS ? 'HOLD’EM' : 'PLO'} Leaderboards`
  const {
    activePromotionIndex,
    activePromotionType,
    selectedStake,
    selectedStakeLeaderboardData,
    setSelectedStake,
    myActiveLeaderboardStakeGroup,
    mySlicedRecentLeaderboards,
  } = store.LeaderboardStore

  useEffect(() => {
    setSelectedStake(myActiveLeaderboardStakeGroup)

    return () => {
      setSelectedStake()
    }
  }, [])

  const leaderboardSections = useMemo(() => {
    return {
      activeLeaderboard: selectedStakeLeaderboardData?.find((stakeLeaderboardData) => stakeLeaderboardData.isActive),
      upcomingLeaderboard: selectedStakeLeaderboardData?.filter(
        (stakeLeaderboardData) => !(stakeLeaderboardData.isActive || stakeLeaderboardData?.userData?.rank > 0),
      ),
    }
  }, [selectedStakeLeaderboardData])

  const onFilterChange = (filter: string) => {
    const eventName = gameType === GAME_TILES.TEXAS ? TRACK_EVENTS.CASH_LEADERBOARDS_HOLDEM_CLICKED : TRACK_EVENTS.CASH_LEADERBOARDS_PLO_CLICKED
    trackEventCleverTap(eventName, store.AuthStore, { stakes: filter }, true)
    setSelectedStake(filter)
  }

  const handlePress = (item, type: 'active' | 'recent' | 'upcoming') => {
    const eventName =
      type === 'active'
        ? TRACK_EVENTS.ACTIVE_LEADERBOARD_CLICKED
        : type === 'recent'
          ? TRACK_EVENTS.RECENTLY_PLAYED_LEADERBOARD_CLICKED
          : TRACK_EVENTS.UPCOMING_LEADERBOARD_CLICKED
    const { text, isIntervalActive, leaderboardDate, finished = false, isAfterStartTime } = getLeaderboardDetails(item)
    const { stakesGroup = 'micro' } = item

    const gameType = item.gameType === GAME_TILES.TEXAS ? 'holdem' : 'plo'
    trackEventCleverTap(eventName, store.AuthStore, { stakes: stakesGroup, mini_game_type: gameType }, true)

    navigation.navigate('LeaderboardInfo', {
      ...item,
      gameFormat: item.gameType,
      gameType: 'cash',
      promotionType: type === 'recent' ? 'myLeaderboard' : activePromotionType,
      selectedPromotionIndex: activePromotionIndex,
      groupId: item.id,
      startingIn: text,
      isIntervalActive,
      leaderBoardFinished: finished,
      isAfterStartTime,
      stakesGroup,
      leaderboardDate,
    })
  }

  const handleViewAll = () => {
    trackEventCleverTap(TRACK_EVENTS.UPCOMING_LEADERBOARD_VIEW_ALL_CLICKED, store.AuthStore, {}, true)
    navigation.navigate('LeaderboardList', { gameType })
  }

  const { activeLeaderboard, upcomingLeaderboard } = leaderboardSections
  const { text, countDownTime, interval } = getLeaderboardDetails(activeLeaderboard) || {}

  const nanoStakeStartDate = store.AppStaticConfigStore?.leaderboardConfig?.nanoStakeStartDate || "2024-04-17 00:00:00"
  const showNanoStake = getDateDiffInMilliseconds(nanoStakeStartDate, Date.now()) > 0

  return (
    <>
      <ScreenHeader title={title} />
      <ScrollView style={styles.Container}>
        <LeaderboardCarousel isLoading={false} containerStyles={styles.CarouselContainer} />
        <ScrollView ref={scrollRef} style={styles.FilterWrapper} horizontal={true} showsHorizontalScrollIndicator={false}>
          <Filter
            defaultFilter={selectedStake}
            filterItemStyle={styles.FilterItem}
            filters={leaderboardStakeFilters(gameType, showNanoStake)}
            onFilterChange={onFilterChange}
            ref={scrollRef}
          />
        </ScrollView>
        {/* Active Leaderboards */}
        {!!activeLeaderboard && (
          <View style={styles.ActiveLeaderboardContainer}>
            <CustomText style={[styles.Title, styles.PaddingBottom16]}>Active Leaderboards</CustomText>
            <LeaderboardActiveListCard
              key={activeLeaderboard?.id}
              title={getTitle(activeLeaderboard)}
              tooltipText={activeLeaderboard?.stake}
              prizePool={activeLeaderboard?.prizePool}
              endsIn={countDownTime ? `Ends in ${countDownTime}` : text}
              stakeGroup={activeLeaderboard?.stakesGroup}
              interval={interval}
              winnings={activeLeaderboard?.userData?.winnings}
              coins={activeLeaderboard?.userData?.coins}
              rank={activeLeaderboard?.userData?.rank}
              paidPlaces={activeLeaderboard?.paidPlaces}
              onPress={() => handlePress(activeLeaderboard, 'active')}
            />
          </View>
        )}
        {upcomingLeaderboard?.length > 0 && (
          <View style={styles.UpcomingLeaderboardContainer}>
            <View style={styles.HeaderContainer}>
              <CustomText style={styles.Title}>Upcoming Leaderboard</CustomText>
              <CustomTouchableOpacity style={styles.ViewAllContainer} onPress={handleViewAll}>
                <CustomText style={styles.ViewAllText}>View All</CustomText>
                <CustomView style={styles.ArrowView}>
                  <Icon name={'ios-arrow-forward'} style={styles.Arrow} />
                </CustomView>
              </CustomTouchableOpacity>
            </View>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.HorizontalScrollContainer}
              style={styles.HorizontalScrollView}
            >
              {upcomingLeaderboard?.slice(0, 3)?.map((leaderboardData) => {
                const { text, interval } = getLeaderboardDetails(leaderboardData)
                const { prizePool = '', gameType = '', stakesGroup = 'micro', paidPlaces = '', stake } = leaderboardData
                return (
                  <LeaderboardListCardScaled
                    key={leaderboardData?.id}
                    isUpcoming={true}
                    prizePool={prizePool}
                    gameType={gameType}
                    paidPlaces={paidPlaces}
                    stake={stake}
                    stakesGroup={stakesGroup}
                    interval={interval}
                    startsIn={text}
                    onPress={() => handlePress(leaderboardData, 'upcoming')}
                  />
                )
              })}
            </ScrollView>
          </View>
        )}
        {mySlicedRecentLeaderboards?.length > 0 && (
          <View style={styles.RecentlyPlayedLeaderboardContainer}>
            <View style={styles.HeaderContainer}>
              <CustomText style={styles.Title}>Recently Played</CustomText>
            </View>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.HorizontalScrollContainer}
              style={styles.HorizontalScrollView}
            >
              {mySlicedRecentLeaderboards?.map((leaderboardData) => {
                const { text, interval, eventStartDate } = getLeaderboardDetails(leaderboardData)
                const { prizePool = '', gameType = '', stakesGroup = 'micro', paidPlaces = '', stake, userData } = leaderboardData
                return (
                  <LeaderboardListCardScaled
                    key={leaderboardData?.id}
                    prizePool={prizePool}
                    gameType={gameType}
                    paidPlaces={paidPlaces}
                    stake={stake}
                    stakesGroup={stakesGroup}
                    interval={interval}
                    startsIn={text}
                    rank={userData?.rank}
                    winnings={userData?.winnings}
                    coins={userData?.coins}
                    eventStartDate={eventStartDate}
                    onPress={() => handlePress(leaderboardData, 'recent')}
                  />
                )
              })}
            </ScrollView>
          </View>
        )}
      </ScrollView>
      <FloatingRedirection type={'cash'} animated={true} />
    </>
  )
})
