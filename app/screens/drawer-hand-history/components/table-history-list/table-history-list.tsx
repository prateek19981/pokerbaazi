import { CustomFlashList, CustomView, FilterComponent, FilterItem, GenericErrorLottie, Icon } from '@components'
import {
  API_GAME_TYPES,
  DAYS_FILTER,
  HAND_HISTORY_CASH_GAMES_FILTERS,
  HAND_HISTORY_FILTER_MINI_GAME_TYPES,
  HAND_HISTORY_FILTER_TYPES,
  HAND_HISTORY_TOURNAMENT_FILTERS,
  SortingFilterDays
} from '@constants'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { colors } from '@theme'
import { translate } from '@translate'
import { images, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { View } from 'react-native'

import { CashGameItem } from '../cash-game-list-item'
import { GAME_HISTORY_LOADER_VARIANT, GameHistoryLoader } from '../game-history-loader'
import { ListFooterComponent } from '../list-footer/list-footer-loader.tsx'
import { OFPGameItem } from '../open-face-poker-game-list-item'
import { SortingModal } from '../sorting-modal'
import { TournamentListItem } from '../tournament-list-item'
import { WinningsFilter } from '../winnings-filter'

import { styles } from './table-history-list.styles'

interface TableHistoryListProps {
  gameType: string
}

const keyExtractor = (_, index) => `game-history-item-${index}`

export const TableHistoryList = observer((props: TableHistoryListProps) => {
  const { gameType } = props
  const navigation = useNavigation()
  const store = useStores()
  const currentRouteName = store.NavigationState.currentRouteName
  const [isRefreshing, setRefreshing] = useState<boolean>(false)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [isLoadingMore, setLoadingMore] = useState<boolean>(false)
  const [isSortingModalVisible, setIsSortingModalVisible] = useState<boolean>(false)
  const [sortingFilter, setSortingFilter] = useState('lastSevenDays')

  const tableHistory = store.GamingHistoryStore.tableHistory[gameType]
  const selectedFilter = store.GamingHistoryStore.selectedFilters[gameType]

  const hasMoreData = useMemo(() => store.GamingHistoryStore.totalRecords[gameType] > tableHistory?.length, [store.GamingHistoryStore.totalRecords[gameType], tableHistory])

  const onItemPress = useRef((item: any) => {
    if (gameType === API_GAME_TYPES.OFP) {
      trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_SESSION_HAND_CLICKED, store.AuthStore, {
        point_value: item.pointValue,
        total_buyin: item.totalBuyIn,
        game_type: gameType,
        internalRefNo: item.internalRefNo
      })
      navigation.navigate('OFPDrawerHandHistorySession', { item })
    } else {
      trackCustomEventFirebase(TRACK_EVENTS.MY_PROFILE_HAND_HISTORY_HAND_SESSION_CLICKED, store.AuthStore, {
        big_blind: item.blinds?.split?.('/')?.[1],
        list_type: gameType,
        game_type: item.miniGamesTypeId,
        buyin: item.buyIn
      })
      navigation.navigate('DrawerHandHistorySession', { item })
    }
  }).current

  const onEndReached = useCallback(() => {
    if (isLoadingMore || !hasMoreData) return
    setLoadingMore(true)
    if (gameType === API_GAME_TYPES.OFP) {
      store.GamingHistoryStore.getOFPLobbyHistory(gameType, true)
    } else {
      store.GamingHistoryStore.getTableHistory(gameType, true)
    }
    setLoadingMore(false)
  }, [isLoadingMore, hasMoreData, gameType])

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    if (gameType === API_GAME_TYPES.OFP) {
      await store.GamingHistoryStore.getOFPLobbyHistory(gameType, false)
    } else {
      await store.GamingHistoryStore.getTableHistory(gameType, false)
    }
    setRefreshing(false)
  }).current

  useEffect(() => {
    (async () => {
      setIsLoading(true)
      if (gameType === API_GAME_TYPES.OFP) {
        await store.GamingHistoryStore.getOFPLobbyHistory(gameType, false)
      } else {
        await store.GamingHistoryStore.getTableHistory(gameType, false)
      }
      setIsLoading(false)
    })()
  }, [selectedFilter])

  useEffect(() => () => {
    store.GamingHistoryStore.resetFilter(gameType)
  }, [])

  useEffect(() => () => {
    setIsSortingModalVisible(false)
  }, [currentRouteName])

  const renderItem = useRef(({ item }) => {
    switch (gameType) {
      case API_GAME_TYPES.CASH: {
        return (
          <CashGameItem
            {...item}
            onItemPress={() => onItemPress(item)}
            customStyles={styles.CustomStyles}
            buyInLabel="Buy-In"
            profitLossLabel="Profit/Loss"
            mainInfoStyles={styles.MainInfo}
          />
        )
      }
      case API_GAME_TYPES.TOURNAMENT: {
        return (
          <TournamentListItem
            {...item}
            onItemPress={() => onItemPress(item)}
            customStyles={styles.CustomStyles}
            buyInLabel="Buy-In"
            winningLabel="Winnings"
            mainInfoStyles={styles.MainInfo}
          />
        )
      }
      case API_GAME_TYPES.OFP: {
        return <OFPGameItem {...item} onItemPress={() => onItemPress(item)} />
      }
    }
    return <></>
  }).current

  const onEmptyListActionPress = useRef(() => {
    switch (gameType) {
      case API_GAME_TYPES.CASH:
        navigation.navigate('HomeCashGames')
        break
      case API_GAME_TYPES.TOURNAMENT:
        navigation.navigate('HomeTourney')
        break
      case API_GAME_TYPES.OFP:
        navigation.navigate('HomeOpenFace')
        break
    }
  }).current

  const handleFilterPress = () => {
    setIsSortingModalVisible(true)
  }

  const handleFilterPopUpModal = () => {
    setIsSortingModalVisible(false)
  }

  const DaysFilter = useCallback(() => (
    <FilterItem
      name={sortingFilter}
      label={SortingFilterDays[sortingFilter]}
      isSelected={true}
      onPress={handleFilterPress}
      rightComponent={<Icon name={'table-arrow-down'} size={12} color={colors.palette.gre7A7} style={styles.RightIcon} />}
      filterItemStyle={styles.DaysFilterMargin}
    />
  ), [sortingFilter])

  const handleSelectedFilter = (filter: Array<string>) => {
    if (gameType === API_GAME_TYPES.CASH) {
      const filterValue: string[] | undefined = filter?.map((item) => HAND_HISTORY_FILTER_MINI_GAME_TYPES[item])
      store.GamingHistoryStore.setFilter(gameType, HAND_HISTORY_FILTER_TYPES.GAME_TYPE, filterValue)
    } else {
      store.GamingHistoryStore.setFilter(gameType, HAND_HISTORY_FILTER_TYPES.GAME_TYPE, filter)
    }
  }

  const handleSortingSelect = (selectedOption: SortingFilterDays) => {
    setSortingFilter(selectedOption)
    store.GamingHistoryStore.setFilter(gameType, HAND_HISTORY_FILTER_TYPES.DATE, selectedOption)
    setIsSortingModalVisible(false)
  }

  const filters = useMemo(() => {
    if (gameType === API_GAME_TYPES.CASH) return HAND_HISTORY_CASH_GAMES_FILTERS
    if (gameType === API_GAME_TYPES.TOURNAMENT) return HAND_HISTORY_TOURNAMENT_FILTERS
    return []
  }, [gameType])

  const onWinningsFilterChange = (filterValue: boolean) => {
    store.GamingHistoryStore.setFilter(gameType, HAND_HISTORY_FILTER_TYPES.SORT_BY, filterValue)
  }

  const ListEmptyComponent = () => (
    <CustomView style={styles.EmptyListStyle}>
      <GenericErrorLottie
        detail={translate('emptyStateMessages.noHandHistoryDrawerAvailableText')}
        errorDetailStyle={styles.EmptyListMessage}
        info={translate('emptyStateMessages.noHandHistoryDrawerAvailableErrorHint')}
        errorInfoStyle={styles.EmptyListInfo}
        actionText={translate('missions.playNow')}
        actionTextStyle={styles.ActionText}
        buttonStyle={styles.ActionButton}
        lottieSource={images.image_no_results}
        isLottie={false}
        isImage
        onPress={onEmptyListActionPress}
      />
    </CustomView>
  )

  return (
    <>
      <View style={styles.FullFlex}>
        <FilterComponent isMultipleSelect={true} fixedComponent={<DaysFilter />} filterItems={filters} onSelect={handleSelectedFilter} />
        {isLoading && !isRefreshing
          ? (
            <GameHistoryLoader variant={GAME_HISTORY_LOADER_VARIANT.GAME_HISTORY} />
          )
          : (
            <CustomView style={styles.ListContainer}>
              {gameType !== API_GAME_TYPES.OFP && tableHistory?.length
                ? (
                  <WinningsFilter
                    value={store.GamingHistoryStore.selectedFilters[gameType]?.sortByWinningsHighToLow}
                    onValueChange={onWinningsFilterChange}
                  />
                )
                : null}
              <CustomFlashList
                keyExtractor={keyExtractor}
                isLoading={isLoading}
                data={tableHistory}
                renderItem={renderItem}
                isRefreshing={isRefreshing}
                onRefresh={onRefresh}
                onEndReached={onEndReached}
                onEndReachedThreshold={0.5}
                contentContainerStyle={styles.ListContentContainer}
                ListEmptyComponent={ListEmptyComponent}
                ListFooterComponent={() => <ListFooterComponent isLoadingMore={isLoadingMore} indicatorColor={colors.palette.black} />}
              />
            </CustomView>
          )}
      </View>
      <SortingModal
        isVisible={isSortingModalVisible}
        title={translate('handHistory.selectInterval')}
        options={DAYS_FILTER}
        handleModalClose={handleFilterPopUpModal}
        handleSelect={handleSortingSelect}
        selectedOption={sortingFilter}
      />
    </>
  )
})
