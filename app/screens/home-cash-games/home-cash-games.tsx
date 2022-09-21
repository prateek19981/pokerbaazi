import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Alert, View } from 'react-native'
import { CommonActions, useIsFocused, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImageBackground, CustomTouchableOpacity, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader, Tooltip, CashGameList, CustomText } from '@components'
import { translate } from '@translate'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { Device, images, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap } from '@utils'
import { config } from '@config'
import { DIALOG_STATE, COIN_TYPE, GAME_ID, GAME_LIST_TYPE } from '@constants'

import { FilterButtons } from './components'
import { ZoomModalBuyIn } from './components/zoom-modal-buy-in/zoom-modal-buy-in'
import { makeStyles } from './home-cash-games.styles'
import { parseBool } from '@baazi-games/js-common-utils'
import { HomeCashGamesFilterModal } from '../home-cash-games-filter-modal/home-cash-games-filter-modal'

const screenId = 'CashGameListing'
export interface HomeCashGamesProps {
  route: any
}

const customProps = {
  title: 'Cash Games',
  dropDownHeight: 100,
  dropDownWidth: 180,
}

const dropDownData = [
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
    title: 'How to play poker',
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

  const { isLoading, isFailed, filteredList: cashGameList, zoomGameList, filterDetails: cashFilterDetails, zoomFilterDetails, activeLeaderboards, isFilterModalVisible } = store.HomeCashGamesGroupsStore
  const { route } = props
  const gameListType = route?.params?.gameListType
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams
  const isCashGames = gameListType === GAME_LIST_TYPE.CASH_GAME
  const applyFilters = parseBool(route?.params?.applyFilters || false)

  const isFlashList = applyFilters && parseBool(route?.params?.flash)
  const filterDetails = isFlashList ? zoomFilterDetails : cashFilterDetails
  const filteredList = isFlashList ? zoomGameList : cashGameList

  const zoomGameSelected = useRef(null)
  const zoomGameBuyInRef = useRef(null)

  const showCustomPracticeGame = isCashGames && store.CashierStore.isBalanceInitiallyFetched && store.CashierStore.totalBalance < 10
  const practiceGamesItem = showCustomPracticeGame && store.HomeCashGamesGroupsStore.getSingleItemByCoinTypeGameId(COIN_TYPE.PRACTICE, [GAME_ID.HOLD_EM])

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const tooltipRef = useRef(null)

  const showBanners = !store.AppStaticConfigStore.playStoreHideDetails
  const listBanners = isCashGames ? store?.AppConfigStore?.cashGamesList : store?.AppConfigStore?.freeRollList

  const openDialog = (header, message, note = '', status = DIALOG_STATE.SORRY, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
  }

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
        },
      },
      { text: translate(`commonMessages.continue`), onPress: () => {} },
    ])
  }

  const handleJoinZoomLobby = async (item) => {
    if (!store.PokerTables.canJoinTables) {
      return showAlert()
    }
    store.PokerTables.setZoomLobby(item.roomName, item.serverAddress)
    zoomGameSelected.current = item
    zoomGameBuyInRef.current.show(item)
  }

  const onPress = useRef((item) => {
    trackCustomEventFirebase(
      item.coinType === COIN_TYPE.CASH || item.coinTypeId === COIN_TYPE.CASH
        ? TRACK_EVENTS.CASH_STAKE_SELECTED
        : (isCashGames ? TRACK_EVENTS.CASH_LISTING_PRACTICE_STAKE_SELECTED : TRACK_EVENTS.PRACTICE_STAKE_SELECTED),
      store.AuthStore,
      { ...item },
    )
    if (item.listType === GAME_LIST_TYPE.ZOOM_GAME) {
      handleJoinZoomLobby(item)
    }
    else {
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  }).current

  const fetchData = useRef(async () => {
    await store.HomeCashGamesGroupsStore.fetch(gameListType)
  }).current

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    await fetchData()
    setRefreshing(false)
  }).current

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
      zoomGameBuyInRef.current?.hide(false)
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
        await fetchData()
        setFetchingData(false)
      }
    }) ()
  }, [store.isLobbyConnected])

  useEffect(() => {
    if (applyFilters) {
      applyInitialFilters()
    }
  }, [applyFilters])

  useEffect(() => {
    if (Device.isFree) {
      trackEventCleverTap(TRACK_EVENTS.FREE_GAMES_CLICK, store.AuthStore)
    }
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
  console.log('RE-RENDER', filteredList?.length)
  return (
    <View style={styles.Container}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {
          isCashGames ? (
            <>
              <ScreenHeader
                rightComponent={getRightComponent()}
                title={customProps.title}
                showTitleDropDown
                onBackButtonPress={onBackButtonPress}
              />
              <FilterButtons
                filterDetails={filterDetails}
                onPress={store.isNewServerFull ? showServerFullDialog : null}
                onViewAllFiltersPress={onViewAllFiltersPress}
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
                list={practiceGamesItem ? [practiceGamesItem, ...filteredList] : filteredList}
                onRefresh={onRefresh}
                onItemPress={onPress}
                showEmptyFooter={gameListType === GAME_LIST_TYPE.PRACTICE_GAME}
                gameListType={gameListType}
                openTablesConfigIds={store.PokerTables.openTablesConfigIds}
                filterDetails={filterDetails}
                banners={(listBanners && showBanners) ? listBanners : null}
                activeLeaderboards={activeLeaderboards}
              />
            )
          }
        </View>
        <HomeCashGamesFilterModal isVisible={isFilterModalVisible} onModalClose={onHideAllFilters}/>
      </CustomImageBackground>

      {!isFetchingData && store.AppStaticConfigStore.zoomGameConfig.zoomGameEnabled && <ZoomModalBuyIn ref={zoomGameBuyInRef} />}

    </View>
  )
})
