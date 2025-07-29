import React, { useCallback, useEffect, useMemo, useRef, useState, JSX } from 'react'
import { ImageStyle, TextStyle, View, ViewStyle } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomFlashList, CustomScrollView, CustomView, FilterButton, IFilterButtonRef, ScreenHeader } from '@components'
import { API_GAME_TYPES, HAND_HISTORY_FILTER_TYPES, HAND_SESSION_ITEM_HEIGHT } from '@constants'
import { AppHaptics, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { ImageType, getImage } from '@assets'
import { useStores } from '@models'
import { useTheme } from '@theme'

import { GAME_HISTORY_LOADER_VARIANT, GameHistoryLoader, WinningsFilter } from '../drawer-hand-history/components'
import { ListFooterComponent } from '../drawer-hand-history/components/list-footer/list-footer-loader'
import { HandItemCard } from './components'
import { SessionHeader } from './components/hand-history-session-header'

import { makeStyles } from './drawer-hand-history-session.styles'

const keyExtractor = (item: { handId: string }): string => item.handId

interface NavigationItem {
  internalRef: string
  gameType: string
  totalNoOfHands: number
  totalNoOfEntries: number
  tournamentId?: number
}

interface DrawerHandHistorySessionProps {
  route: {
    params: {
      item: NavigationItem
    }
  }
}

enum HAND_HISTORY_SESSION_FILTERS_KEY {
  BOMB_POT = 'filterBombPot',
  SPLASH = 'filterSplash',
  EV_CASHOUT = 'filterEvCashout',
  RIT = 'filterRunItTwice',
  RIT_PLUS_ONE = 'filterRunItTwicePlusOne'
}

enum HAND_HISTORY_SESSION_FILTERS_TITLE {
  BOMB_POT = 'Bomb Pot',
  SPLASH = 'Splash',
  EV_CASHOUT = 'EV Cashout',
  RIT = 'Run It Twice',
  RIT_PLUS_ONE = 'Run It Twice⁺¹'
}

interface HandHistoryFilterItemInterface {
  title: HAND_HISTORY_SESSION_FILTERS_TITLE
  key: HAND_HISTORY_SESSION_FILTERS_KEY
  icon: ImageType
}

const HAND_HISTORY_SESSION_FILTERS: HandHistoryFilterItemInterface[] = [
  {
    title: HAND_HISTORY_SESSION_FILTERS_TITLE.BOMB_POT,
    key: HAND_HISTORY_SESSION_FILTERS_KEY.BOMB_POT,
    icon: 'icon_bomb_pot'
  },
  { title: HAND_HISTORY_SESSION_FILTERS_TITLE.SPLASH, key: HAND_HISTORY_SESSION_FILTERS_KEY.SPLASH, icon: 'splash_v2_stats_icon' },
  {
    title: HAND_HISTORY_SESSION_FILTERS_TITLE.EV_CASHOUT,
    key: HAND_HISTORY_SESSION_FILTERS_KEY.EV_CASHOUT,
    icon: 'ev_cashout'
  },
  { title: HAND_HISTORY_SESSION_FILTERS_TITLE.RIT, key: HAND_HISTORY_SESSION_FILTERS_KEY.RIT, icon: 'rit' },
  {
    title: HAND_HISTORY_SESSION_FILTERS_TITLE.RIT_PLUS_ONE,
    key: HAND_HISTORY_SESSION_FILTERS_KEY.RIT_PLUS_ONE,
    icon: 'rit_plus_one'
  }
]

interface FilterComponentInterface {
  filterButtonsRef: Array<IFilterButtonRef | null>
  onFilterItemPress: (key: string, index: number) => Promise<void>
  styles: { [key: string]: ImageStyle | ViewStyle | TextStyle }
}

const FilterComponent = ({ styles, onFilterItemPress, filterButtonsRef }: FilterComponentInterface): JSX.Element => (
  <CustomScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
    <CustomView style={styles.FiltersContainer}>
      {HAND_HISTORY_SESSION_FILTERS.map((item, index) => (
        <FilterButton
          ref={(ref) => (filterButtonsRef[index] = ref)}
          key={index}
          title={item?.title}
          totalFilterCount={0}
          iconPosition={'right'}
          icon={getImage(item?.icon as ImageType)}
          iconStyle={styles.FilterIcon as ImageStyle}
          filterKey={item?.key}
          onPress={() => onFilterItemPress(item?.key, index)}
        />
      ))}
    </CustomView>
  </CustomScrollView>
)

export const DrawerHandHistorySession = observer((props: DrawerHandHistorySessionProps) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const filterButtonsRef = useRef<(IFilterButtonRef | null)[]>(HAND_HISTORY_SESSION_FILTERS.map(() => null)).current
  const [activeFilters, setActiveFilters] = useState<Record<string, boolean>>({})

  const store = useStores()
  const navigation = useNavigation()

  const [isLoading, setLoading] = useState<boolean>(true)
  const [isLoadingMore, setLoadingMore] = useState<boolean>(false)

  const { internalRef, gameType, totalNoOfHands, totalNoOfEntries, tournamentId } = props?.route?.params?.item || {}

  const { sessionData, sessionSelectedFilters } = store.GamingHistoryStore
  const { miniGamesTypeId, hands, bigBlind, totalRecords, tableId, gameVariant, gameName } = sessionData[internalRef] || {}
  const { isEvCashoutEnabled } = store?.AppStaticConfigStore.evCashoutConfig || {}

  const isAllInFold = gameName === 'all_in_fold'

  const filteredHands = useMemo(() => {
    const activeFilterEntries = Object.keys(activeFilters)
    if (!hands || !hands.length || !activeFilterEntries.length) return hands || []

    return hands.filter((handItem: HandType) => activeFilterEntries.every((filterKey) => {
      switch (filterKey) {
        case HAND_HISTORY_SESSION_FILTERS_KEY.SPLASH:
          return handItem.splashDropped
        case HAND_HISTORY_SESSION_FILTERS_KEY.BOMB_POT:
          return handItem.isBombPot
        case HAND_HISTORY_SESSION_FILTERS_KEY.RIT:
          return handItem.tableRitCards?.length && !handItem.tableRit2Cards?.length
        case HAND_HISTORY_SESSION_FILTERS_KEY.RIT_PLUS_ONE:
          return handItem.tableRit2Cards?.length
        case HAND_HISTORY_SESSION_FILTERS_KEY.EV_CASHOUT:
          return handItem.evUsed
        default:
          return true
      }
    }))
  }, [hands, activeFilters])

  const onHandItemPress = (handData: HandType, index: number): void => {
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_SESSION_HAND_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: gameType,
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: handData.handId
    })
    navigation.navigate('DrawerHandHistoryItemModal', { handData, internalRef, hands: filteredHands, index, tableId, miniGamesTypeId, gameVariant, id: handData.handId })
  }

  const onHandPlayPress = (index: number): void => {
    const gameName = store.GamingHistoryStore.sessionData?.[internalRef]?.gameName ?? 'tournament'
    trackCustomEventFirebase(TRACK_EVENTS.HAND_HISTORY_HAND_SESSION_REPLAYER_CLICKED, store.AuthStore, {
      big_blind: bigBlind,
      list_type: gameType,
      game_type: miniGamesTypeId,
      table_id: tableId,
      hand_id: hands[index].handId
    })
    navigation.navigate('PokerTableReplayer', { index, handHistoryList: filteredHands, isAPIHandHistory: true, tableId, gameName, miniGamesTypeId, isInteractiveRitEnabled: store.AppStaticConfigStore?.interactiveRitConfig?.isInteractiveRitEnabled })
  }

  const onEndReached = async (): Promise<void> => {
    if (isLoadingMore) return
    if (filteredHands?.length && totalRecords > filteredHands?.length) {
      setLoadingMore(true)
      await store.GamingHistoryStore.getHandHistory(gameType, internalRef, true, tournamentId)
      setLoadingMore(false)
    }
  }

  useEffect(() => {
    ;(async (): Promise<void> => {
      setLoading(true)
      await store.GamingHistoryStore.getHandHistory(gameType, internalRef, false, tournamentId)
      setLoading(false)
    })()
  }, [internalRef, sessionSelectedFilters])

  useEffect(() => (): void => {
    store.GamingHistoryStore.resetSessionFilter(gameType)
  }, [])

  const showHandPlayIcon: boolean = store.AppStaticConfigStore?.handReplayerConfig?.enabledForAPI

  const renderItem = useCallback(({ item, index }: { item: HandType; index: number }): JSX.Element => (
    <HandItemCard
      data={item}
      showHandPlayIcon={showHandPlayIcon}
      onItemPress={() => onHandItemPress(item, index)}
      onHandPlayPress={() => onHandPlayPress(index)}
    />
  ), [filteredHands, showHandPlayIcon])

  const onWinningsFilterChange = (filterValue: boolean): void => {
    store.GamingHistoryStore.setSessionFilter(gameType, HAND_HISTORY_FILTER_TYPES.SORT_BY, filterValue)
  }
  const onFilterItemPress = async (key: string, index: number): Promise<void> => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    await filterButtonsRef[index]?.toggleFilter(activeFilters[key] ? 0 : 1)
    if (activeFilters[key]) {
      delete activeFilters[key]
      setActiveFilters({ ...activeFilters })
    } else {
      setActiveFilters(prevState => ({
        ...prevState,
        [key]: !prevState[key]
      }))
    }
  }

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Hand History Session'} />
      {isLoading
        ? (
          <GameHistoryLoader variant={GAME_HISTORY_LOADER_VARIANT.HAND_HISTORY_SESSION} />
        )
        : (
          <>
            <CustomView>
              <SessionHeader
                totalNoOfEntries={totalNoOfEntries}
                totalNoOfHands={totalNoOfHands}
                internalRef={internalRef}
                gameType={gameType}
              />
              {isEvCashoutEnabled && gameType === API_GAME_TYPES.CASH && !isAllInFold ? <FilterComponent styles={styles} onFilterItemPress={onFilterItemPress} filterButtonsRef={filterButtonsRef}/> : null}
              {gameType === API_GAME_TYPES.CASH && filteredHands?.length
                ? (
                  <WinningsFilter
                    value={store.GamingHistoryStore.sessionSelectedFilters[gameType]?.sessionSortByWinningsHighToLow}
                    onValueChange={onWinningsFilterChange}
                  />
                )
                : null
              }
            </CustomView>
            <CustomView style={styles.FlashListStyle}>
              <CustomFlashList
                estimatedItemSize={HAND_SESSION_ITEM_HEIGHT}
                data={filteredHands}
                renderItem={renderItem}
                keyExtractor={keyExtractor}
                contentContainerStyle={styles.FlatListContainer}
                onEndReached={onEndReached}
                ListFooterComponent={() => <ListFooterComponent isLoadingMore={isLoadingMore} indicatorColor={colors.palette.black} />}
              />
            </CustomView>
          </>
        )}
    </View>
  )
})
