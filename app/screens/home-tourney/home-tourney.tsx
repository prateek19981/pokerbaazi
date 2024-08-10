import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Keyboard, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import { CommonActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  FilterButtonsNew,
  GenericErrorLottie,
  HeaderAddCashButton,
  Icon,
  IconHeader,
  ScreenHeader,
  Tooltip,
  TourneyList,
} from '@components'
import { images, PACK_VERSION, TRACK_EVENTS, trackEventCleverTapWithJustExtraParams } from '@utils'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { config } from '@config'
import { GAME_LIST_TYPE, LEADERBOARD_TABS, LOBBY_TYPE, TOURNEY_FILTERS } from '@constants'

import { HomeTourneyTopNavigator } from '../../navigation/home-tourney-navigator'

import { HomeTourneyProps } from './home-tourney.props'
import { FILTERS_CONTAINER_HEIGHT, makeStyles } from './home-tourney.styles'
import { HomeTourneyFilterModal } from '../home-tourney-filter-modal/home-tourney-filter-modal'
import { FilterSearchInput } from '../../components/filter-buttons-new/filter-search-input/filter-search-input'
import { TOURNAMENT_SCHEDULE } from './constants'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'

const FILTER_SHOW_HIDE_DURATION = 250

const customProps = {
  title: 'Tournaments',
  dropDownHeight: 220,
  dropDownWidth: 200,
}

const dropDownData = [
  {
    title: 'My Tickets',
    IconName: 'my-tickets',
    navigateTo: 'DrawerMyTickets',
    navigationParams: { uri: '' },
  },
  {
    title: 'Registered Tournaments',
    IconName: 'registered-tourneys',
    navigateTo: 'HomeTourneyRegistered',
    navigationParams: { lobbyType: LOBBY_TYPE.TOURNEY, uri: '' },
  },
  {
    title: 'Leaderboards',
    IconName: 'tournament-leaderboard',
    navigateTo: 'TournamentLeaderboard',
    navigationParams: { listType: LEADERBOARD_TABS.tournaments.name, uri: '', screen: 'Tournament', goBackRoute: null, goBackRouteParams: null },
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'TutorialStartScreen',
    navigationParams: { },
  },
  {
    title: TOURNAMENT_SCHEDULE,
    IconName: 'contents',
    navigateTo: 'BrowserView',
    navigationParams: {
      uri: config.TOURNAMENT_SCHEDULE,
      title: 'Tournament Schedule',
      showHeader: true,
    },
  },
]

const TournamentTabIcon = ({ imageUri }) => {
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  return (
    <View style={styles.TabView}>
      <CustomImage style={styles.TabImage} source={
        imageUri
          ? { uri: imageUri }
          : images['image_all_active_icon']
      } />
    </View>
  )
}

const SEARCH_FILTER_KEY = 'searchText'

export const HomeTourney: React.FunctionComponent<HomeTourneyProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const tooltipRef = useRef(null)
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)
  const { isFailed, filteredList, plsList, nlpList, satelliteList, isFilterModalVisible, registeredTourneyList } = store.HomeTourneysListStore

  const showBanners = store.AppStaticConfigStore.tournamentConfig?.showBanners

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

  const onViewAllFiltersPress = useRef(() => {
    store.HomeTourneysListStore.setIsFilterModalVisible(true)
  }).current

  const onHideAllFilters = useRef(() => {
    store.HomeTourneysListStore.setIsFilterModalVisible(false)
  }).current

  const onToolTipItemPress = useRef(async (navigateTo, title, navigationParams) => {
    await tooltipRef.current.toggleTooltip()
    navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams })

    if (title === TOURNAMENT_SCHEDULE) {
      trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.TOURNAMENT_SCHEDULE_CLICKED, store.AuthStore, {
        userId: store.AuthStore.userId,
        packVersion: PACK_VERSION,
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
    store.AuthStore.authenticateOGE(false, false)
    return () => {
      store.HomeTourneysListStore.clearList()
    }
  }, [])

  const tournamentTabsData = store?.AppConfigStore?.tournamentTabs

  const tabs = [{
    name: 'TAB1',
    list: filteredList,
    label: tournamentTabsData?.tab1?.name || "All",
    image: <TournamentTabIcon imageUri={tournamentTabsData?.tab1?.imageUri} />,
    showSpecialHighlights: true,
  }, {
    name: 'TAB2',
    list: satelliteList,
    label: tournamentTabsData?.tab2?.name || "Satellites",
    image: <TournamentTabIcon imageUri={tournamentTabsData?.tab2?.imageUri} />,
  }, {
    name: 'TAB3',
    list: nlpList,
    label: tournamentTabsData?.tab3?.name || "Specials",
    image: <TournamentTabIcon imageUri={tournamentTabsData?.tab3?.imageUri} />,
  }, {
    name: 'TAB4',
    list: plsList,
    label: tournamentTabsData?.tab4?.name || "Events",
    image: <TournamentTabIcon imageUri={tournamentTabsData?.tab4?.imageUri} />,
  }]

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity testID={title === TOURNAMENT_SCHEDULE ? 'tournament_schedule_button' : null} key={`key-${index}`} style={styles.DropDownItem} onPress={() => onToolTipItemPress(navigateTo, title, navigationParams)}>
          <Icon style={styles.IconStyleDropDown} name={IconName} size={16} />
          <CustomText style={styles.DropDownText}>{title}</CustomText>
        </CustomTouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = () => (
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
  )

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
    store.HomeTourneysListStore.filterDetails.applyFilter({ [SEARCH_FILTER_KEY]: searchQuery })
  }).current

  const AnimatedFilters = useMemo(() => (
    <View style={styles.FiltersContainer} pointerEvents={"box-none"}>
      <Reanimated.View style={[styles.FiltersAnimatedContainer, filtersContainerStyle]}>
        <FilterButtonsNew
          filterDetails={store.HomeTourneysListStore.filterDetails}
          onViewAllFiltersPress={onViewAllFiltersPress}
          filters={TOURNEY_FILTERS}
          eventName={TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED}
        />
        <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={ translate(`tourney.searchInputPlaceholder`)} />
      </Reanimated.View>
    </View>
  ), [isDark])

  const showFilters = useRef(() => {
    if (!isFiltersVisible.current) {
      isFiltersVisible.current = true
      positionY.value = 0
    }
  }).current

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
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
                      tourneyList={tab.list}
                      showSpecialHighlights={tab.showSpecialHighlights}
                      onRefresh={onTourneyRefresh}
                      isRefreshing={isRefreshing}
                      isPlaceholderVisible={isLoading}
                      listType={GAME_LIST_TYPE.TOURNAMENT}
                      banners={showBanners ? store?.AppConfigStore?.tournamentList : []}
                      registeredTourneyList={registeredTourneyList}
                      lobbyType={LOBBY_TYPE.TOURNEY}
                      isSearchFilterEnabled={store.HomeTourneysListStore.filterDetails.isSearchFilterEnabled}
                    />
                    )
              }
            </>
          )}
        />
      </View>
      <HomeTourneyFilterModal isVisible={isFilterModalVisible} onModalClose={onHideAllFilters}/>
    </View>
  )
})
