import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Keyboard, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { FilterButtonsNew, GenericErrorLottie, ScreenHeader, TourneyList } from '@components'
import { images, TRACK_EVENTS } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { GAME_LIST_TYPE, LOBBY_TYPE, TOURNEY_FINISHED_FILTERS } from '@constants'

import { HomeTourneyProps } from './home-tourney.props'
import { FILTERS_CONTAINER_HEIGHT, makeStyles } from './home-tourney.styles'
import { FilterSearchInput } from '../../components/filter-buttons-new/filter-search-input/filter-search-input'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

const FILTER_SHOW_HIDE_DURATION = 250

const SEARCH_FILTER_KEY = 'searchText'

export const HomeTourneyFinished: React.FunctionComponent<HomeTourneyProps> = observer(props => {

  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)
  const { isFailed } = store.HomeTourneysListStore
  const { finishedList } = store.HomeTourneysListStore

  const positionY = useSharedValue<number>(0)
  const filtersContainerStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: positionY.value }]
    }
  })

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const fetchTourneyList = useRef(async (isRefreshing = false) => {
    const loaderSetter = isRefreshing ? setRefreshing : setIsLoading
    loaderSetter(true)
    const isSuccess = await store.HomeTourneysListStore.fetchTourneys(LOBBY_TYPE.TOURNEY, true)
    if (isSuccess) {
      loaderSetter(false)
    }
  }).current

  const onTourneyRefresh = useRef(() => {
    fetchTourneyList(true)
  }).current

  useFocusEffect(useCallback(() => { // Why to use useFocusEffect here
    if (store.isLobbyConnected) {
      fetchTourneyList(false)
    }
  }, [store.isLobbyConnected]))

  useEffect(() => {
    if (store.isLobbyConnected) {
      fetchTourneyList(false)
    }
  }, [store.isLobbyConnected])

  useEffect(() => {
    return () => {
      store.HomeTourneysListStore.clearList()
    }
  }, [])

  const onScrollListener = useRef((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const newScrollYPosition = e?.nativeEvent?.contentOffset?.y
    Keyboard.dismiss()

    if (newScrollYPosition > FILTERS_CONTAINER_HEIGHT && newScrollYPosition !== scrollYPosition.current) {

      const direction = newScrollYPosition > scrollYPosition.current ? 'up' : 'down'

      if (direction === "up") {
        if (isFiltersVisible.current) {
          isFiltersVisible.current = false
          positionY.value = withTiming(-FILTERS_CONTAINER_HEIGHT, { duration: FILTER_SHOW_HIDE_DURATION })
        }
      } else if (direction === "down") {
        if (!isFiltersVisible.current) {
          isFiltersVisible.current = true
          positionY.value = withTiming(0, { duration: FILTER_SHOW_HIDE_DURATION })
        }
      }
      scrollYPosition.current = newScrollYPosition
    }

  }).current

  const onSearchFilter = useRef((searchQuery) => {
    store.HomeTourneysListStore.filterDetailsFinished.applyFilter({ [SEARCH_FILTER_KEY]: searchQuery })
  }).current

  const AnimatedFilters = useMemo(() => (
    <View style={[styles.FiltersContainer, styles.FiltersContainerFinished]} pointerEvents={"box-none"}>
      <Reanimated.View style={[styles.FiltersAnimatedContainer, filtersContainerStyle]}>
        <FilterButtonsNew
          filterDetails={store.HomeTourneysListStore.filterDetailsFinished}
          onViewAllFiltersPress={undefined}
          filters={TOURNEY_FINISHED_FILTERS}
          eventName={TRACK_EVENTS.TOURNAMENT_FINISHED_FILTER_APPLIED}
          showViewAll={false}
        />
        <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={ translate(`tourney.searchInputPlaceholder`)} />
      </Reanimated.View>
    </View>
  ), [isDark])

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Finished Tournaments'} titleStyle={styles.FinishedTitleStyle} />
      <View style={styles.FiltersListParentContainer}>
        {AnimatedFilters}
        {
          isFailed
            ? (
              <GenericErrorLottie
                detail={translate(`emptyStateMessages.noInternetAvailable`)}
                actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
                lottieSource={images['image_no_internet']}
                isLottie={false}
                isImage={true}
                onPress={fetchTourneyList}
              />
              ) : (
              <TourneyList
                onScrollListener={onScrollListener}
                tabFocused={props.navigation.isFocused()}
                tourneyList={finishedList}
                onRefresh={onTourneyRefresh}
                isRefreshing={isRefreshing}
                isPlaceholderVisible={isLoading}
                listType={GAME_LIST_TYPE.TOURNAMENT}
                banners={[]}
                lobbyType={LOBBY_TYPE.TOURNEY}
                isSearchFilterEnabled={store.HomeTourneysListStore.filterDetailsFinished.isSearchFilterEnabled}
                onlyCompleted={true}
              />
              )
        }
      </View>
    </View>
  )
})
