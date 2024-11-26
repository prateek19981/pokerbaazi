import { CustomView, FilterButtonsNew, FilterSearchInput, GenericErrorLottie, TourneyList } from '@components'
import { FREEROLL_FILTERS, GAME_LIST_TYPE, LOBBY_TYPE } from '@constants'
import { useStores } from '@models'
import { useIsFocused } from '@react-navigation/native'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { images, TRACK_EVENTS } from '@utils'
import { observer } from 'mobx-react-lite'
import React, { FC, useEffect, useMemo, useRef, useState } from 'react'
import { Keyboard, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

import { HomeTourneyV1 } from '../../home-tourney/home-tourney-v1'
import { HomeTourneyV2 } from '../../home-tourney/home-tourney-v2'
import { FILTERS_CONTAINER_HEIGHT, makeStyles } from './freerolls-tourney-list.styles'

import { FreerollComponentRef } from './home-tourney.props'

const FILTER_SHOW_HIDE_DURATION = 250

export const FreerollsTourneyList: FC = observer(() => {
  const store = useStores()

  const graphQLListingEnabled = store.AppStateStore.graphQLListingEnabled

  const { freerollList, isFailed, registeredTourneyList } = store.HomeTourneysListStore
  const tourneyRef = useRef<FreerollComponentRef>(null)
  const isFocused = useIsFocused()

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)
  const positionY = useSharedValue<number>(0)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const showBanners = store.AppStaticConfigStore.practiceGamesConfig?.showBanners && !store.AppStaticConfigStore.playStoreHideDetails

  const filtersContainerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: positionY.value }]
  }))

  const onTourneyRefresh = useRef(() => {
    tourneyRef.current?.fetchTourneyList(true)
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

  const onSearchFilter = useRef((searchText: string) => {
    store.HomeTourneysListStore.filterDetails.applyFilter({ searchText })
  }).current

  const showFilters = useRef(() => {
    if (!isFiltersVisible.current) {
      isFiltersVisible.current = true
      positionY.value = 0
    }
  }).current

  const AnimatedFilters = useMemo(() => (
    <View style={styles.FiltersContainer} pointerEvents={'box-none'}>
      <Reanimated.View style={[styles.FiltersAnimatedContainer, filtersContainerStyle]}>
        <FilterButtonsNew
          filterDetails={store.HomeTourneysListStore.filterDetails}
          filters={FREEROLL_FILTERS}
          eventName={TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED}
          lobbyType={LOBBY_TYPE.PRACTICE_GAME}
          showViewAll={false}
        />
        <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={translate('tourney.searchInputPlaceholder')} />
      </Reanimated.View>
    </View>
  ), [isDark, isFocused])

  useEffect(() => {
    showFilters()
  }, [isFocused])

  const FreerollsComponent = graphQLListingEnabled ? HomeTourneyV2 : HomeTourneyV1

  return (
    <CustomView style={styles.Container}>
      {AnimatedFilters}
      <FreerollsComponent
        ref={tourneyRef}
        listType={'FREE_ROLL'}
        setRefreshing={setRefreshing}
        setIsLoading={setIsLoading}
        lobbyType={LOBBY_TYPE.PRACTICE_GAME}
      />
      {isFailed
        ? (
          <GenericErrorLottie
            detail={translate('emptyStateMessages.noInternetAvailable')}
            actionText={translate('emptyStateMessages.actionTextTryAgain')}
            lottieSource={images.image_no_internet}
            onPress={() => tourneyRef.current?.fetchTourneyList(false)}
            isLottie={false}
            isImage={true}
          />
        )
        : (
          <TourneyList
            tabFocused={isFocused}
            tourneyList={freerollList}
            onRefresh={onTourneyRefresh}
            isRefreshing={isRefreshing}
            isPlaceholderVisible={isLoading}
            banners={showBanners ? store?.AppConfigStore?.freeRollList : []}
            listType={GAME_LIST_TYPE.FREE_ROLL}
            registeredTourneyList={registeredTourneyList}
            lobbyType={LOBBY_TYPE.PRACTICE_GAME}
            isNewListing={graphQLListingEnabled}
            onScrollListener={onScrollListener}
          />
        )}
    </CustomView>
  )
})
