import React, { memo, useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { Keyboard, NativeScrollEvent, NativeSyntheticEvent, SectionList, View } from 'react-native'
import { CommonActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomFastText,
  CustomImage,
  CustomLinearGradient,
  CustomShimmerPlaceholder,
  CustomText,
  CustomTouchableOpacity,
  GenericErrorLottie,
  HeaderAddCashButton,
  Icon,
  IconHeader,
  ScreenHeader,
  TinyCarouselReanimated,
  Tooltip
} from '@components'
import { FilterButtonsNew, FilterSearchInput } from './components/filter-buttons'
import { AudioPlayer, debounce, Device, images, Logger, PACK_VERSION, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTapWithJustExtraParams } from '@utils'
import { useStores } from '@models'
import { colors, useTheme } from '@theme'
import { translate } from '@translate'
import { config } from '@config'
import { GAME_LIST_TYPE, GameVariants, LEADERBOARD_TABS, LOBBY_TYPE, TOURNEY_FILTERS, TOURNEY_LISTING_STATUS } from '@constants'

import { HomeTourneyTopNavigator } from '../../navigation/home-tourney-navigator'

import { HomeTourneyProps } from './home-tourney.props'
import { FILTERS_CONTAINER_HEIGHT, makeStyles } from './home-tourney.styles'
import { HomeTourneyFilterModal } from './components/filter-modal/home-tourney-filter-modal'
import { ListTournamentsRequestParams, SortBy, TOURNAMENT_SCHEDULE, Tab, ITouney, LobbyType } from './constants'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { useQuery } from '@apollo/client'
import { GET_TOURNEY_LIST } from './queries'
import { cloneDeep } from '@apollo/client/utilities'
import { TourneyListItemV2 } from './components/tourney-list-item'
import { MyRegisteredTourneyListCompact } from './components/registered-tourney-list/my-registered-tourney-list-compact'

const FILTER_SHOW_HIDE_DURATION = 250

enum actionType {
  SEARCH_LISTING = 'search_listing',
  FETCH_LISTING = 'fetch_listing'
}

const customProps = {
  title: 'Tournaments',
  dropDownHeight: 220,
  dropDownWidth: 200
}

const dropDownData = [
  {
    title: 'My Tickets',
    IconName: 'my-tickets',
    navigateTo: 'DrawerMyTickets',
    navigationParams: { uri: '' }
  },
  {
    title: 'Registered Tournaments',
    IconName: 'registered-tourneys',
    navigateTo: 'HomeTourneyRegistered',
    navigationParams: { lobbyType: LOBBY_TYPE.TOURNEY, uri: '' }
  },
  {
    title: 'Leaderboards',
    IconName: 'tournament-leaderboard',
    navigateTo: 'TournamentLeaderboard',
    navigationParams: { listType: LEADERBOARD_TABS.tournaments.name, uri: '', screen: 'Tournament', goBackRoute: null, goBackRouteParams: null }
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'TutorialStartScreen',
    navigationParams: { }
  },
  {
    title: TOURNAMENT_SCHEDULE,
    IconName: 'contents',
    navigateTo: 'BrowserView',
    navigationParams: {
      uri: config.TOURNAMENT_SCHEDULE,
      title: 'Tournament Schedule',
      showHeader: true
    }
  }
]

const TournamentTabIcon = ({ imageUri }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.TabView}>
      <CustomImage style={styles.TabImage} source={
        imageUri
          ? { uri: imageUri }
          : images.image_all_active_icon
      } />
    </View>
  )
}

const titleDetails = [
  {
    title: 'Late registration available',
    icon: 'late-reg-available-icon',
    lightStyle: {
      background: [colors.palette.green0FT40, colors.palette.green0FT11, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.green0F
    },
    darkStyle: {
      background: [colors.palette.green0FT80, colors.palette.green0FT11, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.greyD3
    }
  },
  {
    title: 'Starting in next 2 hours',
    icon: 'starting-next-hours-icon',
    lightStyle: {
      background: [colors.palette.blue04T40, colors.palette.blue04T11, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.blue04
    },
    darkStyle: {
      background: [colors.palette.blue04T90, colors.palette.blue04T40, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.greyD3
    }
  },
  {
    title: 'Starting later',
    icon: 'starting-later-icon',
    lightStyle: {
      background: [colors.palette.blue04T40, colors.palette.blue04T11, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.blue04
    },
    darkStyle: {
      background: [colors.palette.blue04T90, colors.palette.blue04T40, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.greyD3
    }
  },
  {
    title: 'Started',
    icon: 'started-finished-icon',
    lightStyle: {
      background: [colors.palette.redAE40, colors.palette.redAE10, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.redAE
    },
    darkStyle: {
      background: [colors.palette.redAE40, colors.palette.redAE10, colors.palette.transparent, colors.palette.transparent],
      color: colors.palette.greyD3
    }
  }
]

export const tourneyFilters = {
  buyInHigh: false,
  buyInLow: false,
  buyInMid: false,
  categoryFeatured: false,
  categoryFinished: false,
  categoryHideSatellites: false,
  categoryStarted: false,
  categoryUpcoming: false,
  formatAll: false,
  formatFreezeOut: false,
  formatKnockOut: false,
  formatLiveTournaments: false,
  formatMultiFlight: false,
  formatReBuyAddOn: false,
  formatReEntry: false,
  formatTimeBomb: false,
  formatWinTheButtons: false,
  gameTypePlo: false,
  gameTypeTexas: false,
  maxBuyIn: 300000,
  minBuyIn: 0,
  searchText: '',
  sortBy: 'Time: Ascending',
  buyInCounter: 0,
  totalFilterCount: 0
}

const filter: ListTournamentsRequestParams = {
  Tab: Tab.ALL,
  Category: [],
  Format: [],
  GameType: [],
  BuyIn: [],
  SortBy: SortBy.TIME_DESC
}

const TITLE = {
  MY_TOURNEY: -3,
  SNG_COMPACT: -2,
  NO_TITLE: -1,
  LATE_REG: 0,
  STARTING_NEXT: 1,
  STARTING_LATER: 2,
  STARTED: 3
}

const TourneyListing = [
  {
    title: 'REGISTERED',
    data: []
  },
  {
    title: 'LATE_REG',
    data: []
  },
  {
    title: 'STARTING_NEXT',
    data: []
  },
  {
    title: 'STARTING_LATER',
    data: []
  },
  {
    title: 'ANNOUNCED',
    data: []
  },
  {
    title: 'STARTED',
    data: []
  },
  {
    title: 'FINISHED',
    data: []
  }
]

const createInitialState = () => ({
  graphQlTourneyList: cloneDeep(TourneyListing),
  filteredList: cloneDeep(TourneyListing)
})

const reducer = (state, action) => {
  const data = action.data
  const searchText = action.searchText
  const filterOGETourneys = action.filterOGETourneys
  const newForm = cloneDeep(TourneyListing)
  const filteredForm = cloneDeep(TourneyListing)
  try {
    switch (action.type) {
      case actionType.FETCH_LISTING:
        Object.keys(data).forEach(tourneyListSection => {
          if (data[tourneyListSection] && tourneyListSection !== TOURNEY_LISTING_STATUS.REGISTERED) {
            const listingIndex = newForm.findIndex(item => item.title === tourneyListSection)
            if (listingIndex > -1)
              newForm[listingIndex].data = filterOGETourneys ? data[tourneyListSection].filter(tourney => tourney.isNGE === false) : data[tourneyListSection]
            if (searchText !== '' && data[tourneyListSection] !== null && tourneyListSection !== '__typename') {
              const filteredResults = filterOGETourneys ? data[tourneyListSection]?.filter(item => item.NGE === false && item.tourneyShortName.toLowerCase().includes(searchText.toLowerCase())) : data[tourneyListSection]?.filter(item => item.tourneyShortName.toLowerCase().includes(searchText.toLowerCase()))
              filteredResults.length > 0 ? filteredForm[listingIndex].data = filteredResults : null
            }
          }
        })
        return { ...state, graphQlTourneyList: newForm, filteredList: searchText !== '' ? filteredForm : newForm }
      case actionType.SEARCH_LISTING:
        if (action.searchText === '') {
          return { ...state, filteredList: state.graphQlTourneyList}
        }
        Object.entries(data).forEach(([key, value]) => {
          if (key !== '__typename' && value !== null) {
            const listingIndex = filteredForm.findIndex(item => item.title === key)
            const filteredResults = value?.length > 0 && value?.filter(item => item.tourneyShortName.toLowerCase().includes(searchText.toLowerCase()))
            filteredResults.length > 0 ? filteredForm[listingIndex].data = filteredResults : null
          }
        })
        return { ...state, graphQlTourneyList: state.graphQlTourneyList, filteredList: filteredForm }
      default:
        return 'Unrecognized command'
    }
  } catch (e) {
    Logger.info('HomeTourneyV2: TourneyListReducer', e)
    return state
  }
}

export const TourneyListV2: React.FunctionComponent<HomeTourneyProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const filterOGETourneys = !!store.AppStaticConfigStore.tournamentConfig?.graphQLOnlyOGEListing
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const tooltipRef = useRef(null)
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)
  const [filterRequestParams, setRequestParams] = useState(cloneDeep(filter))
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false)
  const [filtersForm, setFiltersForm] = useState<typeof tourneyFilters>(cloneDeep(tourneyFilters))
  const [searchText, setSearchText] = useState('')
  const [tourneyListState, dispatch] = useReducer(reducer, null, createInitialState)
  const tabFocused = props.navigation.isFocused()
  const tabFocusedRef = useRef(tabFocused)
  if (tabFocusedRef.current !== tabFocused) {
    tabFocusedRef.current = tabFocused
  }

  const showBanners = store.AppStaticConfigStore.tournamentConfig?.showBanners

  const { data, loading, error, refetch } = useQuery(GET_TOURNEY_LIST, {
    variables: filterRequestParams,
    errorPolicy: 'ignore'
  })
  const registeredTourneyList = data?.listTournaments?.tournamentList[TOURNEY_LISTING_STATUS.REGISTERED]

  const positionY = useSharedValue<number>(0)
  const filtersContainerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: positionY.value }]
  }))

  useEffect(() => {
    if (data && Object.keys(data?.listTournaments?.tournamentList)?.length > 0) {
      dispatch({
        type: actionType.FETCH_LISTING,
        data: data?.listTournaments.tournamentList,
        searchText,
        filterOGETourneys
      })
    }
  }, [data])

  useEffect(debounce(() => {
    if (data && Object.keys(data?.listTournaments?.tournamentList)?.length > 0) {
      dispatch({
        type: actionType.SEARCH_LISTING,
        data: data?.listTournaments.tournamentList,
        searchText,
        filterOGETourneys
      })
    }
  }, 250), [searchText])

  useEffect(() => {
    refetch()
  }, [filterRequestParams])

  useFocusEffect(
    useCallback(() => {
      refetch()
    }, [])
  )

  const onViewAllFiltersPress = useRef(() => {
    setIsFilterModalVisible(true)
  }).current

  const onHideAllFilters = useRef(() => {
    setIsFilterModalVisible(false)
  }).current

  const onToolTipItemPress = useRef(async (navigateTo, title, navigationParams) => {
    await tooltipRef.current.toggleTooltip()
    navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams })

    if (title === TOURNAMENT_SCHEDULE) {
      trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.TOURNAMENT_SCHEDULE_CLICKED, store.AuthStore, {
        userId: store.AuthStore.userId,
        packVersion: PACK_VERSION
      }, true, false)
    }
  }).current

  const onBackButtonPress = useRef(() => {
    navigation.dispatch((state) => (
      CommonActions.reset({
        ...state,
        history: []
      })))
    navigation.navigate('LobbyNavigator')
  }).current

  const tournamentTabsData = store?.AppConfigStore?.tournamentTabs

  const tabs = [{
    name: 'ALL',
    label: tournamentTabsData?.tab1?.name || 'All',
    image: <TournamentTabIcon imageUri={tournamentTabsData?.tab1?.imageUri} />
  }, {
    name: 'SATELLITES',
    label: tournamentTabsData?.tab2?.name || 'Satellites',
    image: <TournamentTabIcon imageUri={tournamentTabsData?.tab2?.imageUri} />
  }, {
    name: 'TAB3',
    label: tournamentTabsData?.tab3?.name || 'Specials',
    image: <TournamentTabIcon imageUri={tournamentTabsData?.tab3?.imageUri} />
  }, {
    name: 'TAB4',
    label: tournamentTabsData?.tab4?.name || 'Events',
    image: <TournamentTabIcon imageUri={tournamentTabsData?.tab4?.imageUri} />
  }]

  const renderPopover = useCallback(() => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity testID={title === TOURNAMENT_SCHEDULE ? 'tournament_schedule_button' : null} key={`key-${index}`} style={styles.DropDownItem} onPress={() => onToolTipItemPress(navigateTo, title, navigationParams)}>
          <Icon style={styles.IconStyleDropDown} name={IconName} size={16} />
          <CustomText style={styles.DropDownText}>{title}</CustomText>
        </CustomTouchableOpacity>
      ))}
    </View>
  ), [dropDownData])

  const RightComponent = useRef(() => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton/>
      <Tooltip
        skipAndroidStatusBar={true}
        ref={tooltipRef}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.inverseWhiteBlackColor}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <IconHeader icon="header-more"
          color={colors.palette.white}
          size={24}
          style={[styles.TableRoundButton, styles.IconMore]}
          testID="tournament_options" />
      </Tooltip>
    </View>
  )).current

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

  const onScrollListener = useRef((e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const newScrollYPosition = e?.nativeEvent?.contentOffset?.y
    Keyboard.dismiss()

    if (newScrollYPosition > FILTERS_CONTAINER_HEIGHT && newScrollYPosition !== scrollYPosition.current) {

      const isDirectionUp = newScrollYPosition > scrollYPosition.current ? true : false

      if (isDirectionUp) {
        if (isFiltersVisible.current) {
          isFiltersVisible.current = false
          positionY.value = withTiming(-FILTERS_CONTAINER_HEIGHT, { duration: FILTER_SHOW_HIDE_DURATION })
        }
      } else {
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

  const AnimatedFilters = useMemo(() => (
    <View style={styles.FiltersContainer} pointerEvents={'box-none'}>
      <Reanimated.View style={[styles.FiltersAnimatedContainer, filtersContainerStyle]}>
        <FilterButtonsNew
          filterDetails={filtersForm}
          onViewAllFiltersPress={onViewAllFiltersPress}
          filters={TOURNEY_FILTERS}
          eventName={TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED}
          tourneyFilters={filterRequestParams}
          applyFilter={applyFilter}
        />
        <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={ translate('tourney.searchInputPlaceholder')} />
      </Reanimated.View>
    </View>
  ), [isDark, filtersForm])

  const showFilters = useRef((e) => {
    if (e && e.target) {
      const currentTab = e.target.split('-')[0]
      setRequestParams(prevForm => {
        const newForm = { ...prevForm }
        newForm.Tab = currentTab
        return newForm
      })
      filterRequestParams.Tab = currentTab
      if (!isFiltersVisible.current) {
        isFiltersVisible.current = true
        positionY.value = 0
      }
    }
  }).current

  const resetFilters = useCallback(() => {
    setRequestParams(cloneDeep(filter))
    setFiltersForm(cloneDeep(tourneyFilters))
  }, [])

  const onSubmitFilterModal = useCallback((filterDetailsForm, requestParamsForm: ListTournamentsRequestParams) => {
    setFiltersForm(filterDetailsForm)
    setRequestParams({ ...requestParamsForm })
  }, [])

  const HeaderComponent = useMemo(() => {
    const banners = showBanners ? store?.AppConfigStore?.tournamentList : []
    const RegisteredComponent = searchText === '' ? <MyRegisteredTourneyListCompact registeredTourneyList={registeredTourneyList} /> : null
    if (!store.AppStaticConfigStore.playStoreHideDetails && banners?.length) {
      return (
        <View style={styles.HeaderContainer}>
          <TinyCarouselReanimated items={banners} from={GAME_LIST_TYPE.TOURNAMENT} showHowToPlay={false} useHorizontalScroll={Device.isAndroid}/>
          {RegisteredComponent}
        </View>
      )
    } else {
      return (
        <View style={styles.HeaderContainer}>
          {RegisteredComponent}
        </View>
      )
    }
  }, [showBanners, registeredTourneyList, searchText])

  const FooterComponent = useMemo(() => {
    const onViewCompletedTournaments = () => {
      navigation.navigate('HomeTourneyFinished', { lobbyType: LobbyType.TOURNAMENT })
    }
    return (
      <CustomTouchableOpacity style={styles.FinishedContainer} onPress={onViewCompletedTournaments}>
        <CustomFastText style={styles.FinishedText}>{translate('tourney.viewFinishedTour')}</CustomFastText>
      </CustomTouchableOpacity>
    )
  }, [])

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
    if (tabFocusedRef.current) {
      navigation.navigate('HomeTourneyDetails', {
        tourney: {
          tourneyId: tourney.tourneyId,
          serverId: tourney.serverId,
          gameType: tourney.gameType,
          serverUrl: tourney.serverUrl,
          tourneyName: tourney.tourneyName,
          tourneyShortName: tourney.tourneyShortName,
          listType: GAME_LIST_TYPE.TOURNAMENT,
          lobbyId: LOBBY_TYPE.TOURNEY,
          buyIn: tourney.buyIn,
          tourneyCoinType: 1,
          lobbyName: tourney.lobbyName,
          isNGE: tourney.isNGE,
          status: tourney.status

        }
      })
    }
  }).current

  const renderItem = useRef(({ item }) => <TourneyListItemV2 tourney={item} onPress={onTourneyPress} />).current

  const listHeaderComponent = ({ tourneyListSection }) => {
    if (titleDetails[tourneyListSection]) {
      return (
        <CustomLinearGradient
          testID={`games-lobby-tournaments-section-header-${tourneyListSection}`}
          colors={isDark ? titleDetails[tourneyListSection].darkStyle.background : titleDetails[tourneyListSection].lightStyle.background}
          useAngle={true}
          angle={90}
          style={styles.Content}
        >
          <Icon name={titleDetails[tourneyListSection].icon}
            size={20}
            style={styles.ContentIcon}
            color={isDark ? titleDetails[tourneyListSection].darkStyle.color : titleDetails[tourneyListSection].lightStyle.color} />
          <CustomFastText style={[styles.ContentValue, { color: isDark ? titleDetails[tourneyListSection].darkStyle.color : titleDetails[tourneyListSection].lightStyle.color }]}>{titleDetails[tourneyListSection].title}</CustomFastText>
        </CustomLinearGradient>
      )
    }
    return null
  }

  const MemoisedHeader = memo(listHeaderComponent)

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={RightComponent()}
        title={customProps.title}
        showTitleDropDown
        onBackButtonPress={onBackButtonPress}
      />
      <View style={styles.FiltersListParentContainer}>
        {AnimatedFilters}
        <HomeTourneyTopNavigator
          tabs={tabs}
          tabPress={showFilters}
          {...props}
          renderScreen={(props, tab) => (
            <>
              {
                loading
                  ? <CustomShimmerPlaceholder count={7} style={styles.ShimmerPlaceholder} containerStyle={styles.ShimmerPlaceholderContainer} />
                  : error && (data && Object.keys(data?.listTournaments.tournamentList)?.length === 0)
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
                      <SectionList
                        style={styles.ListContainer}
                        sections={tourneyListState.filteredList}
                        keyExtractor={item => `${item.itemType}-${item.tourneyId}`}
                        renderItem={renderItem}
                        renderSectionHeader={({section: {title, data}}) => (
                          data && data?.length > 0 ? <MemoisedHeader tourneyListSection={TITLE[title]} /> : null
                        )}
                        onRefresh={refetch}
                        refreshing={loading}
                        progressViewOffset={FILTERS_CONTAINER_HEIGHT}
                        onScroll={onScrollListener}
                        ListHeaderComponent={HeaderComponent}
                        ListFooterComponent={FooterComponent}
                        stickySectionHeadersEnabled={false}
                      />
                    )
              }
            </>
          )}
        />
      </View>
      <HomeTourneyFilterModal isVisible={isFilterModalVisible} onModalClose={onHideAllFilters} filterDetails={filtersForm} resetFilters={resetFilters} requestTypeFilters={filterRequestParams} onSubmitFilterModal={onSubmitFilterModal} />
    </View>
  )
})
