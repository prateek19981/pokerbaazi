import { getImage } from '@assets'
import React, { FC, JSX, useMemo, useRef, useState } from 'react'
import { Keyboard, NativeScrollEvent, NativeSyntheticEvent, View } from 'react-native'
import Reanimated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated'
import { CommonActions, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  CustomImage,
  CustomText,
  CustomTouchableOpacity,
  FilterButtonsNew,
  FilterSearchInput,
  GenericErrorLottie,
  HeaderAddCashButton,
  Icon,
  IconHeader,
  ScreenHeader,
  Tooltip,
  TourneyList
} from '@components'
import { images, PACK_VERSION, TRACK_EVENTS, trackEventCleverTapWithJustExtraParams } from '@utils'
import { GAME_LIST_TYPE, LEADERBOARD_TABS, LOBBY_TYPE, TOURNEY_FILTERS } from '@constants'
import { config } from '@config'
import { useStores } from '@models'
import { useTheme } from '@theme'
import { translate } from '@translate'
import { HomeTourneyTopNavigator } from '../../navigation/home-tourney-navigator'

import { HomeTourneyFilterModal } from '../home-tourney-filter-modal/home-tourney-filter-modal'
import { HomeTourneyListingGetter } from './components/home-tourney-listing-getter'

import { HomeTourneyProps, TourneyComponentRef } from './home-tourney.props'
import { FILTERS_CONTAINER_HEIGHT, makeStyles } from './home-tourney.styles'
import { getIsTourneyGraphQLEnabled, LobbyType } from './use-tourney-list.ts'

const customProps = {
  title: 'Tournaments',
  dropDownHeight: 260,
  dropDownWidth: 200
}

const FILTER_SHOW_HIDE_DURATION = 250

export const TOURNAMENT_SCHEDULE = 'Tournament Schedule'

const dropDownData = [
  {
    title: 'Player of the Year 2025',
    IconName: 'trending-arrow',
    navigateTo: 'PoyLeaderboard',
    navigationParams: { uri: '' }
  },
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
    navigationParams: {
      listType: LEADERBOARD_TABS.tournaments.name,
      uri: '',
      screen: 'Tournament',
      goBackRoute: null,
      goBackRouteParams: null
    }
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'TutorialStartScreen',
    navigationParams: {}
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

const TournamentTabIcon = ({ imageUri }): JSX.Element => {
  const { colors } = useTheme()
  const styles = makeStyles(colors)

  return (
    <View style={styles.TabView}>
      <CustomImage style={styles.TabImage} source={imageUri ? { uri: imageUri } : getImage('tournament_icon_all')} />
    </View>
  )
}

export const HomeTourney: FC<HomeTourneyProps> = observer((props) => {
  const navigation = useNavigation()

  const store = useStores()

  const { shouldGoBack = false } = props?.route?.params || {}
  const tournamentTabsData = store?.AppConfigStore?.tournamentTabs
  const { isFailed, filteredList, plsList, nlpList, satelliteList, registeredTourneyList } = store.HomeTourneysListStore
  const showBanners = store.AppStaticConfigStore.tournamentConfig?.showBanners

  const { isFilterModalVisible } = store.HomeTourneysListStore
  const { myTicketsV2Enabled } = store.AppStaticConfigStore?.myTicketsConfig || {}
  const UPDATED_TOURNEY_FILTERS = myTicketsV2Enabled
    ? [
      ...TOURNEY_FILTERS,
      {
        title: 'My Tickets',
        key: 'myTickets',
        enabled: true,
        icon: images.image_filter_my_ticket,
        iconStyle: { height: 18, width: 18 },
        order: 4
      }
    ]
    : [...TOURNEY_FILTERS]

  const tooltipRef = useRef(null)
  const tourneyRef = useRef<TourneyComponentRef>(null)
  const isFiltersVisible = useRef(true)
  const scrollYPosition = useRef(0)

  const isFocused = useIsFocused()

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [listingAPIFailed, setListingAPIFailed] = useState(false)

  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors)

  const positionY = useSharedValue<number>(0)
  const tourneyGraphQLEnabled = !listingAPIFailed && getIsTourneyGraphQLEnabled(LobbyType.TOURNAMENT)

  const tabs = [
    {
      name: 'TAB1',
      list: filteredList,
      label: tournamentTabsData?.tab1?.name || 'All',
      image: <TournamentTabIcon imageUri={tournamentTabsData?.tab1?.imageUri} />
    },
    {
      name: 'TAB2',
      list: satelliteList,
      label: tournamentTabsData?.tab2?.name || 'Satellites',
      image: <TournamentTabIcon imageUri={tournamentTabsData?.tab2?.imageUri} />
    },
    {
      name: 'TAB3',
      list: nlpList,
      label: tournamentTabsData?.tab3?.name || 'Specials',
      image: <TournamentTabIcon imageUri={tournamentTabsData?.tab3?.imageUri} />
    },
    {
      name: 'TAB4',
      list: plsList,
      label: tournamentTabsData?.tab4?.name || 'Events',
      image: <TournamentTabIcon imageUri={tournamentTabsData?.tab4?.imageUri} />
    }
  ]

  const filtersContainerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: positionY.value }]
  }))

  const onSearchFilter = useRef((searchText: string) => {
    store.HomeTourneysListStore.filterDetails.applyFilter({ searchText })
  }).current

  const onViewAllFiltersPress = useRef(() => {
    store.HomeTourneysListStore.setIsFilterModalVisible(true)
  }).current

  const onHideAllFilters = useRef(() => {
    store.HomeTourneysListStore.setIsFilterModalVisible(false)
  }).current

  const onToolTipItemPress = useRef(async (navigateTo: string, title: string, navigationParams: object) => {
    await tooltipRef.current?.toggleTooltip()
    navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams })

    if (title === TOURNAMENT_SCHEDULE) {
      trackEventCleverTapWithJustExtraParams(
        TRACK_EVENTS.TOURNAMENT_SCHEDULE_CLICKED,
        store.AuthStore,
        {
          userId: store.AuthStore.userId,
          packVersion: PACK_VERSION
        },
        true,
        false
      )
    }
  }).current

  const onBackButtonPress = useRef(() => {
    navigation.dispatch((state) =>
      CommonActions.reset({
        ...state,
        history: []
      })
    )
    shouldGoBack ? navigation.goBack() : navigation.navigate('LobbyNavigator')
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

  const renderPopover = (): JSX.Element => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity
          testID={title === TOURNAMENT_SCHEDULE ? 'tournament_schedule_button' : undefined}
          key={`key-${index}`}
          style={styles.DropDownItem}
          onPress={() => onToolTipItemPress(navigateTo, title, navigationParams)}
        >
          <Icon style={styles.IconStyleDropDown} name={IconName} size={16} />
          <CustomText style={styles.DropDownText}>{title}</CustomText>
        </CustomTouchableOpacity>
      ))}
    </View>
  )

  const getRightComponent = (): JSX.Element => (
    <View style={styles.HeaderRightComponentContainer}>
      <HeaderAddCashButton />
      <Tooltip
        skipAndroidStatusBar={true}
        ref={tooltipRef}
        containerStyle={styles.DropDownContainer}
        backgroundColor={colors.inverseWhiteBlackColor as string}
        overlayColor={colors.palette.transparent}
        popover={renderPopover()}
        height={customProps.dropDownHeight}
        width={customProps.dropDownWidth}
      >
        <IconHeader
          icon="header-more"
          color={colors.palette.white}
          size={24}
          style={[styles.TableRoundButton, styles.IconMore]}
          testID="tournament_options"
        />
      </Tooltip>
    </View>
  )

  const AnimatedFilters = useMemo(
    () => (
      <View style={styles.FiltersContainer} pointerEvents={'box-none'}>
        <Reanimated.View style={[styles.FiltersAnimatedContainer, filtersContainerStyle]}>
          <FilterButtonsNew
            filterDetails={store.HomeTourneysListStore.filterDetails}
            onViewAllFiltersPress={onViewAllFiltersPress}
            filters={UPDATED_TOURNEY_FILTERS}
            eventName={TRACK_EVENTS.TOURNAMENT_FILTER_APPLIED}
            lobbyType={LOBBY_TYPE.TOURNEY}
          />
          <FilterSearchInput onSearchFilter={onSearchFilter} placeholder={translate('tourney.searchInputPlaceholder')} />
        </Reanimated.View>
      </View>
    ),
    [isDark, isFocused]
  )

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
        <HomeTourneyListingGetter
          tourneyRef={tourneyRef}
          listType={LobbyType.TOURNAMENT}
          setRefreshing={setRefreshing}
          setIsLoading={setIsLoading}
          setListingAPIFailed={setListingAPIFailed}
          lobbyType={LOBBY_TYPE.TOURNEY}
          tourneyGraphQLEnabled={tourneyGraphQLEnabled}
        />
        <HomeTourneyTopNavigator
          tabs={tabs}
          tabPress={showFilters}
          {...props}
          renderScreen={(_props, tab) => (
            <>
              {isFailed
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
                    tabFocused={isFocused}
                    tourneyList={tab.list}
                    onRefresh={onTourneyRefresh}
                    isRefreshing={isRefreshing}
                    isPlaceholderVisible={isLoading}
                    listType={GAME_LIST_TYPE.TOURNAMENT}
                    banners={showBanners ? store?.AppConfigStore?.tournamentList : []}
                    registeredTourneyList={registeredTourneyList}
                    lobbyType={LOBBY_TYPE.TOURNEY}
                    isSearchFilterEnabled={store.HomeTourneysListStore.filterDetails.isSearchFilterEnabled}
                    isNewListing={tourneyGraphQLEnabled}
                  />
                )}
            </>
          )}
        />
      </View>
      <HomeTourneyFilterModal
        isVisible={isFilterModalVisible}
        onModalClose={onHideAllFilters}
        filterDetails={store.HomeTourneysListStore.filterDetails}
      />
    </View>
  )
})
