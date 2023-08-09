import React, { Fragment, FunctionComponent, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Alert, View } from 'react-native'
import { CommonActions, StackActions, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { Portal } from '@gorhom/portal'

import { CashGameList, CustomImageBackground, CustomText, CustomTouchableOpacity, FilterButtonsNew, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader, Tooltip, Icon } from '@components'
import { translate } from '@translate'
import { useTheme } from '@theme'
import { useStores } from '@models'
import { Device, images, TRACK_EVENTS, parseBool, trackCustomEventFirebase, trackEventCleverTap, trackPlotlineEvent, PLOTLINE_EVENTS } from '@utils'
import { config } from '@config'
import { AOF_FILTERS, CASH_GAME_FILTERS, COIN_TYPE, DIALOG_STATE, GameVariants, GAME_LIST_TYPE, LEADERBOARD_TABS, LOBBY_ID } from '@constants'

import { LobbyBuyInModal, AOFModalBuyIn } from './components'
import { HomeCashGamesSortModal } from '../home-cash-games-sort-modal/home-cash-games-sort-modal'

import { makeStyles } from './home-cash-games.styles'
import { DialogOptions } from '../../models/toaster'

const screenId = 'CashGameListing'
export interface HomeCashGamesProps {
  route: any
}

const customPropsCash = {
  title: 'Cash Games',
  dropDownHeight: 100,
  dropDownWidth: 180,
}

const customPropsAof = {
  title: 'All-in or Fold',
  dropDownHeight: 100,
  dropDownWidth: 200,
}

const dropDownDataCash = [
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'CashLeaderboards',
    navigationParams: {
      screen: 'Cash',
      goBackRoute: 'HomeCashGames',
      listType: LEADERBOARD_TABS.cashGames.name,
      goBackRouteParams: { gameListType: GAME_LIST_TYPE.CASH_GAME },
    },
  },
  {
    title: 'How to play poker',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.HOW_TO_PLAY_POKER }
  }
]

const dropDownDataAof = [
  {
    title: 'Leaderboards',
    IconName: 'lobby-drawer-leaderboard',
    navigateTo: 'Leaderboards',
    navigationParams: {
      screen: 'Cash',
      goBackRoute: 'HomeCashGames',
      goBackRouteParams: { gameListType: GAME_LIST_TYPE.CASH_GAME },
    },
  },
  {
    title: 'How to play All-in or Fold',
    IconName: 'more-about',
    navigateTo: 'BrowserView',
    navigationParams: { uri: config.HOW_TO_PLAY_POKER }
  }
]

export const HomeCashGames: FunctionComponent<HomeCashGamesProps> = observer((props) => {
  const navigation = useNavigation()
  const store = useStores()
  const { colors, isDark } = useTheme()
  const styles = makeStyles(colors, isDark)

  const isFocused = useIsFocused()

  const { isLoading, isFailed, cashGameList, flashGameList, aofGameList, filterDetails: cashFilterDetails, zoomFilterDetails, aofFilterDetails, isFilterModalVisible, activeLeaderboards } = store.HomeCashGamesGroupsStore
  const { route } = props
  const gameListType = route?.params?.gameListType || GAME_LIST_TYPE.CASH_GAME
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams
  const isCashGames = gameListType === GAME_LIST_TYPE.CASH_GAME
  const isPracticeGames = gameListType === GAME_LIST_TYPE.PRACTICE_GAME
  const isAof = gameListType === GAME_LIST_TYPE.All_IN_OR_FOLD
  const applyFilters = parseBool(route?.params?.applyFilters || false)

  let customProps = customPropsCash
  if (isAof) {
    customProps = customPropsAof
  }

  let dropDownData: any = dropDownDataCash
  if (isAof) {
    dropDownData = dropDownDataAof
  }

  const isFlashList = applyFilters && parseBool(route?.params?.flash)
  const filterDetails = isAof ? aofFilterDetails : (isFlashList ? zoomFilterDetails : cashFilterDetails)
  const filteredList = isAof ? aofGameList : (isFlashList ? flashGameList : cashGameList)

  const gameSelected = useRef(null)
  const buyInModalRef = useRef(null)
  const aofModalRef = useRef(null)

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const tooltipRef = useRef(null)

  const showBanners = !store.AppStaticConfigStore.playStoreHideDetails

  const listBanners = isCashGames
    ? store?.AppConfigStore?.cashGamesList
    : isAof
      ? store?.AppConfigStore?.allinOrFoldList
      : store?.AppConfigStore?.freeRollList

  const funBanners = store?.AppConfigStore?.homeBanners.homeFunFormats

  const BuyInContainer: any = Device.isAndroid && isPracticeGames ? Portal : Fragment
  const buyInContainerProps: any = Device.isAndroid && isPracticeGames ? { hostName: 'PracticeGames' } : {}

  const openDialog = useRef((header, message, note = '', status = DIALOG_STATE.SORRY, buttons = [], options: DialogOptions = {}) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons }, options)
  }).current

  const showServerFullDialog = useRef(() => {
    openDialog('accountApi.warning', 'accountApi.allTablesOccupied')
  }).current

  const showAlert = () => {
    Alert.alert(translate(`commonMessages.maximumTableOpened`), translate(`commonMessages.3TablesAllowed`), [
      {
        text: translate(`commonMessages.gotoMyTables`),
        onPress: () => {
          navigation.navigate('PokerTableMain', {
            openTableIds: null,
            disableAnimation: true,
          })
          if (store.NavigationState.currentRouteName !== 'Home') {
            navigation.dispatch(StackActions.popToTop())
          }
        },
      },
      { text: translate(`commonMessages.continue`), onPress: () => {} },
    ])
  }

  const handleJoinGame = async (item) => {
    if (!store.PokerTables.canJoinTables) {
      return showAlert()
    }
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME) {
      store.PokerTables.setZoomLobby(item.roomName, item.serverAddress)
    }
    gameSelected.current = item
    buyInModalRef.current.show(item)
    trackPlotlineEvent(PLOTLINE_EVENTS.BUYIN_MODAL_SHOWN, {
      list_type: item.listType,
      game_type: GameVariants[item.gameId],
      big_blind: item.bigBlind,
      room_id: item.roomName
    })
  }

  const onPress = useRef((item) => {
    trackCustomEventFirebase(
      item.coinType === COIN_TYPE.CASH || item.coinTypeId === COIN_TYPE.CASH
        ? TRACK_EVENTS.CASH_STAKE_SELECTED
        : (isCashGames ? TRACK_EVENTS.CASH_LISTING_PRACTICE_STAKE_SELECTED : TRACK_EVENTS.PRACTICE_STAKE_SELECTED),
      store.AuthStore,
      { ...item },
    )
    if (item.newGameEngine) {
      if (item.tableSize > 8) {
        Alert.alert(`Table with number of seats - ${item.tableSize} is not supported in mobile app`)
        return
      }
      if (item.lobbyId === LOBBY_ID.RING_GAME && !item.isAutoJoinEnabled) {
        navigation.navigate('HomeCashGamesItemModal', { item })
      } else if ([LOBBY_ID.ZOOM_GAME, LOBBY_ID.RING_GAME].includes(item.lobbyId)) {
        handleJoinGame(item)
      } else if (item.lobbyId === LOBBY_ID.ALL_IN_OR_FOLD) {
        aofModalRef?.current?.show(item)
      }
    } else {
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  }).current

  const onLongPress = useRef((item) => {
    if (item.lobbyId === LOBBY_ID.ZOOM_GAME || (item.lobbyId === LOBBY_ID.RING_GAME && item.newGameEngine && !item.isAutoJoinEnabled)) {
      handleJoinGame(item)
    } else {
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  }).current

  const fetchData = useCallback(async (isRefreshing = false) => {
    !isRefreshing && store.HomeCashGamesGroupsStore.clearList()
    await store.HomeCashGamesGroupsStore.fetch(gameListType)
  }, [gameListType])

  const onRefresh = async () => {
    setRefreshing(true)
    await fetchData(true)
    setRefreshing(false)
  }

  const onViewAllFiltersPress = useRef(() => {
    store.HomeCashGamesGroupsStore.setIsFilterModalVisible(true)
  }).current

  const onHideAllFilters = useRef(() => {
    store.HomeCashGamesGroupsStore.setIsFilterModalVisible(false)
  }).current

  const onBackButtonPress = async () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
      navigation.setParams({ goBackRoute: null, goBackRouteParams: null } as never)
    } else {
      navigation.dispatch((state) => (CommonActions.reset({ ...state, history: [] })))
      navigation.navigate('LobbyNavigator')
    }
  }

  const applyInitialFilters = () => {
    if (applyFilters) {
      const filters = {}
      Object.keys(route?.params).forEach(key => {
        filters[key] = parseBool(route?.params[key])
      })
      filterDetails.applyFilter(filters)
    }
  }

  useEffect(() => {
    if (!isFocused) {
      buyInModalRef.current?.hide(false)
    }
  }, [isFocused])

  useEffect(() => {
    if (!(store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable')) {
      navigation.setParams({ from: null } as never)
    }
  }, [store.PokerTables.isFocused])

  useEffect(() => {
    (async () => {
      if (store.isLobbyConnected) {
        try {
          await fetchData()
        } catch (err) {
          console.log('fetchData', err)
        }
        setFetchingData(false)
      }
    }) ()
  }, [store.isLobbyConnected, gameListType, isFlashList])

  useEffect(() => {
    if (applyFilters) {
      applyInitialFilters()
    }
  }, [applyFilters])

  useEffect(() => {
    if (Device.isFree) {
      trackEventCleverTap(TRACK_EVENTS.FREE_GAMES_CLICK, store.AuthStore)
    }
  }, [route?.params])

  useEffect(() => {
    store.HomeCashGamesGroupsStore.getActiveLeaderboards()
    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [])

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity key={`key-${index}`} style={styles.DropDownItem} onPress={() => { navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams }); tooltipRef.current.toggleTooltip() } }>
          <Icon style={styles.IconStyle} name={IconName} size={16} />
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

  const filters = useMemo(() => {
    return isAof ? AOF_FILTERS : CASH_GAME_FILTERS.filter((item) => !(item.key === 'superHoldem' && !store.AppStaticConfigStore.superHoldemGameConfig.superHoldemEnabled))
  }, [isAof])
  return (
    <View style={styles.Container}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {
          (isCashGames || isAof) ? (
            <>
              <ScreenHeader
                rightComponent={getRightComponent()}
                title={customProps.title}
                showTitleDropDown
                onBackButtonPress={onBackButtonPress}
              />
              <FilterButtonsNew
                filters={filters}
                filterDetails={filterDetails}
                onPress={store.isNewServerFull ? showServerFullDialog : null}
                onViewAllFiltersPress={onViewAllFiltersPress}
                eventName={isAof ? TRACK_EVENTS.ALLIN_OR_FOLD_FILTER_APPLIED : TRACK_EVENTS.CASH_FILTER_APPLIED}
                mainFilterTitle={'Sort'}
              />
            </>
          ) : null
        }
        <View style={styles.ListContainer}>
          {
            isFailed ? (
              <GenericErrorLottie
                detail={translate(`emptyStateMessages.noInternetAvailable`)}
                actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
                lottieSource={images['image_no_internet']}
                isLottie={false}
                isImage={true}
                onPress={fetchData}
              />
            ) : (
              <CashGameList
                isLoading={isFetchingData || isLoading}
                isRefreshing={isRefreshing}
                list={filteredList}
                onRefresh={onRefresh}
                onItemPress={onPress}
                onLongPress={onLongPress}
                showEmptyFooter={gameListType === GAME_LIST_TYPE.PRACTICE_GAME}
                gameListType={gameListType}
                openTablesConfigIds={store.PokerTables.openTablesConfigIds}
                filterDetails={filterDetails}
                banners={(listBanners && showBanners) ? listBanners : null}
                funBanners={funBanners}
                activeLeaderboards={activeLeaderboards}
              />
            )
          }
        </View>
        <HomeCashGamesSortModal isVisible={isFilterModalVisible} onModalClose={onHideAllFilters}/>
      </CustomImageBackground>
      <BuyInContainer {...buyInContainerProps}>
        {!isFetchingData
          ? <>
              <LobbyBuyInModal ref={buyInModalRef} />
              <AOFModalBuyIn ref={aofModalRef} />
            </>
          : null
        }
      </BuyInContainer>
    </View>
  )
})
