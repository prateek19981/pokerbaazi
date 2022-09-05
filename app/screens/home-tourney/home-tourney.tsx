import React, { useCallback, useEffect, useRef, useState } from 'react'
import { InteractionManager, View } from 'react-native'
import { CommonActions, StackActions, useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import {
  GenericErrorLottie,
  IconHeader,
  ScreenHeader,
  TourneyList,
  Tooltip,
  HeaderAddCashButton,
  CustomTouchableOpacity,
  CustomText,
} from '@components'
import { AppHaptics, images } from '@utils'
import { useStores } from '@models'
import { Icon, useTheme } from '@theme'
import { translate } from '@translate'
import { config } from '@config'
import { GAME_LIST_TYPE, LOBBY_TYPE } from '@constants'

import { HomeTourneyTopNavigator } from '../../navigation/home-tourney-navigator'

import { HomeTourneyProps } from './home-tourney.props'
import { makeStyles } from './home-tourney.styles'
import { HomeTourneyFilterModal } from '../home-tourney-filter-modal/home-tourney-filter-modal'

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
  dropDownHeight: 180,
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
    navigateTo: 'Leaderboards',
    navigationParams: { uri: '', screen: 'Tournament', goBackRoute: null, goBackRouteParams: null },
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.HOW_TO_PLAY_POKER },
  }
]

export const HomeTourney: React.FunctionComponent<HomeTourneyProps> = observer(props => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)
  const tooltipRef = useRef(null)
  const { isFailed, filteredList, plsList, nlpList, satelliteList } = store.HomeTourneysListStore

  const [isRefreshing, setRefreshing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [showAllFilters, setShowAllFilters] = useState(false)

  const unsubscribeVibration = useRef(null)

  const fetchTourneyList = useRef(async() => {
    if (!isRefreshing) setIsLoading(true)
    await store.HomeTourneysListStore.fetchTourneys(LOBBY_TYPE.TOURNEY)
    if (isLoading) setIsLoading(false)
  }).current

  const getTourneyList = useRef(async () => {
    try {
      setRefreshing(true)
      await fetchTourneyList()
    } finally {
      setRefreshing(false)
    }
  }).current

  const onViewAllFiltersPress = useRef(() => {
    setShowAllFilters(true)
  }).current

  const onHideAllFilters = useRef(() => {
    setShowAllFilters(false)
  }).current

  const onToolTipItemPress = useRef((navigateTo, title, navigationParams) => {
    navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams })
    tooltipRef.current.toggleTooltip()
  }).current

  const onBackButtonPress = useRef(() => {
    navigation.dispatch((state) => (
      CommonActions.reset({
        ...state,
        history: []
      })))
    navigation.navigate('LobbyNavigator')
  }).current

  useEffect(() => {
    if (store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable') {
      InteractionManager.runAfterInteractions(() => {
        // For preventing crash when opening table using active badge in android
        setTimeout(() => {
          const numberOfRoutesToPop = store.NavigationState.currentRouteName === 'HomeTourney' ? 1 : 2
          const popAction = StackActions.pop(numberOfRoutesToPop)
          navigation.dispatch(popAction)
        }, 200)

      })
    } else {
      navigation.setParams({ from: null } as never)
    }
  }, [store.PokerTables.isFocused])

  useFocusEffect(useCallback(() => { // Why to use useFocusEffect here
    if (store.isLobbyConnected) {
      InteractionManager.runAfterInteractions(async () => {
        await store.HomeTourneysListStore.fetchTourneys(LOBBY_TYPE.TOURNEY)
        setIsLoading(false)
        unsubscribeVibration.current = props.navigation.addListener('tabPress', () => {
          store.PokerTables.isVibrationSelected && AppHaptics.notificationAsync(AppHaptics.NotificationFeedbackType.Error)
        })
      })
    }
  }, [store.isLobbyConnected]))

  useEffect(() => {
    (async () => { if (store.isLobbyConnected) { await getTourneyList() } })()
  }, [store.isLobbyConnected])

  useEffect(() => {
    return () => {
      store.HomeTourneysListStore.clearList()
      unsubscribeVibration.current && unsubscribeVibration.current()
    }
  }, [])

  const tabs = [{
    name: 'TAB1',
    list: filteredList
  }, {
    name: 'TAB2',
    list: satelliteList
  }, {
    name: 'TAB3',
    list: nlpList
  }, {
    name: 'TAB4',
    list: plsList
  }]

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity key={`key-${index}`} style={styles.DropDownItem} onPress={() => onToolTipItemPress(navigateTo, title, navigationParams)}>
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
          style={[styles.TableRoundButton, styles.IconMore]}/>
      </Tooltip>
    </View>
  )

  return (
    <View style={styles.Container}>
      <ScreenHeader
        rightComponent={getRightComponent()}
        title={customProps.title}
        showTitleDropDown
        onBackButtonPress={onBackButtonPress}
      />
      <HomeTourneyTopNavigator
        tabs={tabs}
        {...props}
        onViewAllFiltersPress={onViewAllFiltersPress}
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
                    tabFocused={props.navigation.isFocused()}
                    tourneyList={tab.list}
                    onRefresh={getTourneyList}
                    isRefreshing={isRefreshing}
                    isPlaceholderVisible={isLoading}
                    banners={store?.AppConfigStore?.tournamentList}
                    listType={GAME_LIST_TYPE.TOURNAMENT}
                  />
                  )
            }
          </>
        )}
      />
      <HomeTourneyFilterModal isVisible={showAllFilters} onModalClose={onHideAllFilters}/>
    </View>
  )
})
