import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Keyboard, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomFlashList, CustomShimmerPlaceholder, GenericErrorLottie, ScreenHeader } from '@components'
import { AudioPlayer, images, RefreshControl, TRACK_EVENTS, trackCustomEventFirebase } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { GAME_LIST_TYPE, GameVariants, TOURNEY_FINISHED_FILTERS } from '@constants'

import { HomeTourneyProps } from './home-tourney.props'
import { FILTERS_CONTAINER_HEIGHT, makeStyles } from './home-tourney.styles'
import { FilterSearchInput } from '../../components/filter-buttons-new/filter-search-input/filter-search-input'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { useQuery } from '@apollo/client'
import { GET_FINISHED_TOURNEY } from './queries'
import { ITouney, ListTournamentsRequestParams, LobbyType, SortBy, Tab } from './constants'
import { cloneDeep } from '@apollo/client/utilities'
import { TourneyListItemV2 } from './components/tourney-list-item'
import { config } from '@config'
import { tourneyFilters } from './home-tourney'
import { FilterButtonsNew } from './components/filter-buttons'

const FILTER_SHOW_HIDE_DURATION = 250

const filter: ListTournamentsRequestParams = {
  Tab: Tab.ALL,
  BuyIn: [],
  Category: [],
  SortBy: SortBy.TIME_DESC
}

const transformData = (data, searchText) => {
  if (!data) return
  let finalData = data?.listTournaments?.tournamentList?.FINISHED || []
  if (searchText) {
    finalData = finalData?.filter(el => el.tourneyName?.toLowerCase()?.includes(searchText?.toLowerCase()))
  }
  return finalData
}

export const HomeTourneyFinishedV2: React.FunctionComponent<HomeTourneyProps> = observer(props => {
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)

  const navigation = useNavigation()
  const { lobbyType } = props.route?.params || { lobbyType: LobbyType.TOURNAMENT }

  const [filterRequestParams, setRequestParams] = useState(cloneDeep(filter))
  const [searchText, setSearchText] = useState('')
  const [filtersForm, setFiltersForm] = useState<typeof tourneyFilters>(cloneDeep(tourneyFilters))

  const { data, loading, error, refetch } = useQuery(GET_FINISHED_TOURNEY, {
    variables: { ...filterRequestParams, LobbyType: lobbyType },
    errorPolicy: 'ignore'
  })

  const finishedList = transformData(data, searchText)

  useEffect(() => {
    refetch()
  }, [filterRequestParams])

  const positionY = useSharedValue<number>(0)
  const filtersContainerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: positionY.value }]
  }))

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

  const onSearchFilter = useRef((searchQuery) => {
    setSearchText(searchQuery)
  }).current

  const applyFilter = useCallback((filterKey, value, label, filterType) => {
    if (value === true) {
      setRequestParams(prevForm => {
        const newForm = { ...prevForm }
        newForm[filterType].push(label)
        return newForm
      })
    } else {
      const index = filterRequestParams[filterType].indexOf(label)
      if (index > -1) {
        setRequestParams(prevForm => {
          const newForm = { ...prevForm }
          newForm[filterType].splice(index, 1)
          return newForm
        })
      }
    }
    setFiltersForm(prevForm => {
      const newForm = { ...prevForm }
      newForm[filterKey] = value
      value ? newForm.totalFilterCount += 1 : newForm.totalFilterCount -= 1
      if (filterType === 'BuyIn')
        value ? newForm.buyInCounter += 1 : newForm.buyInCounter -= 1
      return newForm
    })
  }, [])

  const AnimatedFilters = useMemo(() => (
    <View style={[styles.FiltersContainer, styles.FiltersContainerFinished]} pointerEvents={'box-none'}>
      <Reanimated.View style={[styles.FiltersAnimatedContainer, filtersContainerStyle]}>
        <FilterButtonsNew
          filterDetails={filtersForm}
          onViewAllFiltersPress={undefined}
          filters={TOURNEY_FINISHED_FILTERS}
          eventName={TRACK_EVENTS.TOURNAMENT_FINISHED_FILTER_APPLIED}
          showViewAll={false}
          tourneyFilters={filterRequestParams}
          applyFilter={applyFilter}
        />
        <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={translate('tourney.searchInputPlaceholder')} />
      </Reanimated.View>
    </View>
  ), [isDark, filtersForm])

  const onTourneyPress = useRef((tourney: ITouney) => {
    AudioPlayer.playClickSound()
    trackCustomEventFirebase(TRACK_EVENTS.TOURNAMENT_SELECTED, store.AuthStore,
      {
        buyIn: tourney.buyIn,
        featured: tourney.featured,
        miniGameTypeId: tourney.gameId,
        isSatellite: tourney.isSatellite,
        playerCount: tourney.playerCount,
        tournamentStartTime: tourney.startTime,
        tournamentPrize: tourney.winAmount,
        tournamentName: tourney.tourneyName,
        tournamentId: tourney.tourneyId,
        isMultiDay: tourney.isMultiDay,
        isBountyTournament: tourney.bountyTournament,
        isWinTheButtonTournament: tourney.winTheButtons,
        listType: GAME_LIST_TYPE.TOURNAMENT,
        gameType: GameVariants[tourney.gameId]
      }
    )
    navigation.navigate('HomeTourneyDetails', {
      tourney: {
        tourneyId: tourney.tourneyId,
        serverId: tourney.serverId,
        gameType: tourney.gameType,
        serverUrl: tourney.serverUrl,
        tourneyName: tourney.tourneyName,
        tourneyShortName: tourney.tourneyShortName,
        listType: GAME_LIST_TYPE.TOURNAMENT,
        buyIn: tourney.buyIn,
        tourneyCoinType: 1,
        lobbyName: tourney.lobbyName,
        isNGE: tourney.isNGE,
        status: tourney.status

      }
    })
  }).current

  const renderItem = useRef(({ item }) => <TourneyListItemV2 tourney={item} onPress={onTourneyPress} />).current

  return (
    <View style={styles.Container}>
      <ScreenHeader title={'Finished Tournaments'} titleStyle={styles.FinishedTitleStyle} />
      <View style={styles.FiltersListParentContainer}>
        {AnimatedFilters}
        {
          error && !data?.listTournaments?.tournamentList?.length
            ? (
              <GenericErrorLottie
                detail={translate('emptyStateMessages.noInternetAvailable')}
                actionText={translate('emptyStateMessages.actionTextTryAgain')}
                lottieSource={images.image_no_internet}
                isLottie={false}
                isImage={true}
                onPress={refetch}
              />
            )
            : (
              <View style={styles.Container}>
                <CustomFlashList
                  isLoading={loading}
                  data={finishedList}
                  estimatedItemSize={134}
                  renderItem={renderItem}
                  contentContainerStyle={styles.FlashListContainerStyle}
                  refreshControl={
                    <RefreshControl
                      onRefresh={refetch}
                      refreshing={loading}
                      progressViewOffset={FILTERS_CONTAINER_HEIGHT}
                    />
                  }
                  onScroll={onScrollListener}
                  keyExtractor={(item) => `${item.tourneyName}-${item.tourneyId}`}
                  emptyListTitle={translate('emptyStateMessages.noTournamentsAvailableHeading')}
                  emptyListMessage={translate('emptyStateMessages.noTournamentsAvailableText')}
                  loaderComponent={
                    config.ENABLE_SHIMMER_PLACEHOLDER
                      ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
                      : null
                  }
                />
              </View>
            )
        }
      </View>
    </View>
  )
})
