import React, { useCallback, useMemo } from 'react'
import { styles } from './leaderboard-list.styles'
import { ScreenHeader } from '@components'
import { Filter } from '../components/filter'
import { useStores } from '@models'
import { observer } from 'mobx-react-lite'
import { LeaderboardListCard } from '../components/leaderboard-list-card/leaderboard-list-card'
import Animated from 'react-native-reanimated'
import { ListEmptyComponent } from '../components/list-empty-component/list-empty-component'
import { getLeaderboardDetails, getTitle, leaderboardStakeFilters } from '../drawer-leaderboard.utils'
import { LeaderboardListProps } from './leaderboard-list.props'
import { ScrollView, View } from 'react-native'
import { useNavigation } from '@react-navigation/core'
import { FloatingRedirection } from '../../drawer-leaderboard/leaderboard-components'
import { getDateDiffInMilliseconds } from '@utils'

export const LeaderboardList: React.FC<LeaderboardListProps> = observer(
  ({
    route: {
      params: { gameType },
    },
  }) => {
    const store = useStores()
    const navigation = useNavigation()
    const { activePromotionType, activePromotionIndex, selectedStake, setSelectedStake, selectedStakeLeaderboardData } =
      store.LeaderboardStore

    const keyExtractor = (item, index) => `leaderboard-item-${item.id}-${index}`

    const onFilterChange = (filter: string) => {
      setSelectedStake(filter)
    }

    const upcomingLeaderboard = useMemo(() => {
      return selectedStakeLeaderboardData?.filter(
        (stakeLeaderboardData) => !(stakeLeaderboardData.isActive || stakeLeaderboardData?.userData?.rank > 0),
      )
    }, [selectedStakeLeaderboardData])

    const handlePress = (item) => {
      const { text, isIntervalActive, leaderboardDate, finished = false, isAfterStartTime } = getLeaderboardDetails(item)
      const { stakesGroup = 'micro' } = item

      navigation.navigate('LeaderboardInfo', {
        ...item,
        gameFormat: item.gameType,
        gameType: 'cash',
        promotionType: activePromotionType,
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

    const renderItem = useCallback(({ item }) => {
      const { prizePool = '', gameType = '', stakesGroup = 'micro', paidPlaces = '', stake, userData } = item
      const { text, interval, eventStartDate } = getLeaderboardDetails(item)

      return (
        <View style={styles.ListCardContainer}>
          <LeaderboardListCard
            isUpcoming={true}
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
          />
        </View>
      )
    }, [])

    const renderHeader = () => {
      const nanoStakeStartDate = store.AppStaticConfigStore?.leaderboardConfig?.nanoStakeStartDate || "2024-04-17 00:00:00"
      const showNanoStake = getDateDiffInMilliseconds(nanoStakeStartDate, Date.now()) > 0

      return (
        <View style={styles.Container}>
          <ScrollView
            style={styles.FilterWrapper}
            contentContainerStyle={styles.FilterContainer}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          >
            <Filter
              defaultFilter={selectedStake}
              filterItemStyle={styles.FilterItem}
              filters={leaderboardStakeFilters(gameType, showNanoStake)}
              onFilterChange={onFilterChange}
            />
          </ScrollView>
        </View>
      )
    }

    const title = getTitle({ gameType, stakesGroup: selectedStake })

    return (
      <>
        <ScreenHeader title={title} />
        <Animated.FlatList
          contentContainerStyle={styles.ListContainer}
          data={upcomingLeaderboard}
          renderItem={renderItem}
          ListHeaderComponent={renderHeader}
          keyExtractor={keyExtractor}
          ListEmptyComponent={ListEmptyComponent}
          stickyHeaderIndices={[0]}
        />
        <FloatingRedirection type={'cash'} animated={true} />
      </>
    )
  },
)
