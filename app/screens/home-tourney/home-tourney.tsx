import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Animated, Keyboard, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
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

const customProps = {
  title: 'Tournaments',
  arrowImg: 'header-back',
  headerIcon1: 'header-question',
  headerIcon2: 'header-wallet',
  headerIcon3: 'header-more',
  dropDownIcon1: 'my-tickets',
  dropDownIcon2: 'registered-tourneys',
  dropDownIcon3: 'leader-boards',
  dropDownIcon4: 'leader-boards',
  dropDownIcon5: 'leader-boards',
  dropDownText1: 'My Tickets',
  dropDownText2: 'Registered Tourneys',
  dropDownText3: 'Leaderboards',
  dropDownText4: 'Tutorial',
  dropDownText5: 'How to play tournaments',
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
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'TournamentLeaderboard',
    navigationParams: { listType: LEADERBOARD_TABS.tournaments.name, uri: '', screen: 'Tournament', goBackRoute: null, goBackRouteParams: null },
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.HOW_TO_PLAY_POKER },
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

  const translateY = useRef(new Animated.Value(0)).current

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
          Animated.timing(translateY, {
            toValue: -FILTERS_CONTAINER_HEIGHT,
            useNativeDriver: true,
            duration: 500
          }).start()
        }

      } else if (direction === "down") {
        if (!isFiltersVisible.current) {
          isFiltersVisible.current = true
          Animated.timing(translateY, {
            toValue: 0,
            useNativeDriver: true,
            duration: 500
          }).start()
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
      <Animated.View style={[styles.FiltersAnimatedContainer, { transform: [{ translateY }] }]}>
        <FilterButtonsNew
          filterDetails={store.HomeTourneysListStore.filterDetails}
          onViewAllFiltersPress={onViewAllFiltersPress}
          filters={TOURNEY_FILTERS}
          eventName={TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED}
        />
        <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={ translate(`tourney.searchInputPlaceholder`)} />
      </Animated.View>
    </View>
  ), [isDark])

  const showFilters = useRef(() => {
    if (!isFiltersVisible.current) {
      isFiltersVisible.current = true
      translateY.setValue(0)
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
                      onRefresh={onTourneyRefresh}
                      isRefreshing={isRefreshing}
                      isPlaceholderVisible={isLoading}
                      listType={GAME_LIST_TYPE.TOURNAMENT}
                      banners={store?.AppConfigStore?.tournamentList}
                      registeredTourneyList={registeredTourneyList}
                      lobbyType={LOBBY_TYPE.TOURNEY}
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
