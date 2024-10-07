import { FilterButtonsNew, FilterSearchInput, GenericErrorLottie, ScreenHeader, TourneyList } from '@components'
import { FREEROLL_TOURNEY_FINISHED_FILTERS, GAME_LIST_TYPE, LOBBY_TYPE, TOURNEY_FINISHED_FILTERS } from '@constants'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { images, TRACK_EVENTS } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useMemo, useRef, useState } from 'react'
import { Keyboard, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { HomeTourneyV1 } from './home-tourney-v1'
import { HomeTourneyV2 } from './home-tourney-v2'

import { TourneyComponentRef } from './home-tourney.props'
import { FILTERS_CONTAINER_HEIGHT, makeStyles } from './home-tourney.styles'

export interface TourneyFinishedProps {
  route: {
    params: {
      lobbyType: number
    }
  }
}

const FILTER_SHOW_HIDE_DURATION = 250

export const HomeTourneyFinished: FC<TourneyFinishedProps> = observer((props) => {
  const store = useStores()
  const graphQLListingEnabled = store.AppStateStore.graphQLListingEnabled
  const { isFailed, finishedList } = store.HomeTourneysListStore
  const { lobbyType } = props.route.params

  const FinishedTourneyComponent = graphQLListingEnabled ? HomeTourneyV2 : HomeTourneyV1

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)
  const tourneyRef = useRef<TourneyComponentRef>(null)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const positionY = useSharedValue<number>(0)
  const filtersContainerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: positionY.value }]
  }))

  const onSearchFilter = useRef((searchText: string) => {
    store.HomeTourneysListStore.filterDetails.applyFilter({ searchText })
  }).current

  const onScrollListener = useRef((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const newScrollYPosition = e?.nativeEvent?.contentOffset?.y
    Keyboard.dismiss()

    if (newScrollYPosition > FILTERS_CONTAINER_HEIGHT && newScrollYPosition !== scrollYPosition.current) {
      const direction = newScrollYPosition > scrollYPosition.current ? 'up' : 'down'

      if (direction === 'up') {
        if (isFiltersVisible.current) {
          isFiltersVisible.current = false
          positionY.value = withTiming(-FILTERS_CONTAINER_HEIGHT, { duration: FILTER_SHOW_HIDE_DURATION })
        }
      } else if (direction === 'down') {
        if (!isFiltersVisible.current) {
          isFiltersVisible.current = true
          positionY.value = withTiming(0, { duration: FILTER_SHOW_HIDE_DURATION })
        }
      }
      scrollYPosition.current = newScrollYPosition
    }
  }).current

  const onTourneyRefresh = useRef(() => {
    tourneyRef.current?.fetchTourneyList(true)
  }).current

  const AnimatedFilters = useMemo(
    () => (
      <View style={[styles.FiltersContainer, styles.FiltersContainerFinished]} pointerEvents={'box-none'}>
        <Reanimated.View style={[styles.FiltersAnimatedContainer, filtersContainerStyle]}>
          <FilterButtonsNew
            filterDetails={store.HomeTourneysListStore.filterDetails}
            onViewAllFiltersPress={undefined}
            filters={lobbyType === LOBBY_TYPE.PRACTICE_GAME ? FREEROLL_TOURNEY_FINISHED_FILTERS : TOURNEY_FINISHED_FILTERS}
            eventName={TRACK_EVENTS.TOURNAMENT_FINISHED_FILTER_APPLIED}
            showViewAll={false}
            lobbyType={lobbyType}
          />
          <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={translate('tourney.searchInputPlaceholder')} />
        </Reanimated.View>
      </View>
    ),
    [isDark]
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Finished Tournaments'} titleStyle={styles.FinishedTitleStyle} />
      <View style={styles.FiltersListParentContainer}>
        {AnimatedFilters}
        <FinishedTourneyComponent
          ref={tourneyRef}
          listType={lobbyType === LOBBY_TYPE.PRACTICE_GAME ? 'FREE_ROLL' : 'TOURNAMENT'}
          setRefreshing={setRefreshing}
          setIsLoading={setIsLoading}
          lobbyType={lobbyType}
        />
        {isFailed && !finishedList?.length
          ? (
            <GenericErrorLottie
              detail={translate('emptyStateMessages.noInternetAvailable')}
              actionText={translate('emptyStateMessages.actionTextTryAgain')}
              lottieSource={images.image_no_internet}
              isLottie={false}
              isImage={true}
              onPress={() => tourneyRef.current?.fetchTourneyList(false)}
            />
          )
          : (
            <TourneyList
              onScrollListener={onScrollListener}
              tabFocused={true}
              tourneyList={finishedList}
              onRefresh={onTourneyRefresh}
              isRefreshing={isRefreshing}
              isPlaceholderVisible={isLoading}
              listType={GAME_LIST_TYPE.TOURNAMENT}
              lobbyType={LOBBY_TYPE.TOURNEY}
              isSearchFilterEnabled={store.HomeTourneysListStore.filterDetails.isSearchFilterEnabled}
              onlyCompleted={true}
              isNewListing={graphQLListingEnabled}
            />
          )}
      </View>
    </View>
  )
})
