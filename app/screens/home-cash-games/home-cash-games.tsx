import React, { FunctionComponent, useEffect, useRef, useState } from 'react'
import { Alert, InteractionManager, Text, View } from 'react-native'
import { CommonActions, StackActions, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomImageBackground, CustomTouchableOpacity, GenericErrorLottie, HeaderAddCashButton, IconHeader, ScreenHeader, TinyCarousel, Tooltip } from '@components'
import { translate } from '@translate'
import { Icon, useTheme } from '@theme'
import { useStores } from '@models'
import { Device, images, TRACK_EVENTS, trackCustomEvent, trackEventCleverTap } from '@utils'
import { config } from '@config'
import { DIALOG_STATE, COIN_TYPE, GAME_ID, GAME_LIST_TYPE } from '@constants'
import { v4 as uuid } from 'uuid'

import { FilterButtons, GameList } from './components'
import { ZoomModalBuyIn } from './components/zoom-modal-buy-in/zoom-modal-buy-in'
import { makeStyles } from './home-cash-games.styles'

const screenId = 'CashGameListing'
export interface HomeCashGamesProps {
  route: any
  showBanners?: boolean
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
  const {
    isLoading,
    isZoomLoading,
    isFailed,
    isZoomFailed,
    filteredList,
    filterDetails,
    cashGameList,
    zoomGameList,
    fetchZoomList,
    joinZoomLobby,
    setBuyInModal,
    leaveZoomLobby,
    joinZoomGameRequest,
    zoomTableData,
    setZoomTableData,
    openingTable,
    setOpeningTable,
    openSelectedTable,
    setOpenSelectedTable,
    setZoomLobby
  } = store.HomeCashGamesGroupsStore
  const { showBanners = true, route } = props
  const gameListType = route?.params?.gameListType
  const goBackRoute = route?.params?.goBackRoute
  const goBackRouteParams = route?.params?.goBackRouteParams
  const isCashGames = gameListType === GAME_LIST_TYPE.CASH_GAME
  const [zoomGameItem, setZoomGameItem] = useState(null)
  const zoomGameBuyIn = useRef(null)

  const showCustomPracticeGame = isCashGames && store.CashierStore.isBalanceInitiallyFetched && store.CashierStore.totalBalance < 10
  const practiceGamesItem = showCustomPracticeGame && store.HomeCashGamesGroupsStore.getSingleItemByCoinTypeGameId(COIN_TYPE.PRACTICE, [GAME_ID.HOLD_EM])

  const [isRefreshing, setRefreshing] = useState(false)
  const [isFetchingData, setFetchingData] = useState(true)

  const tooltipRef = useRef(null)

  const cashGamesListBanners = store?.AppConfigStore?.cashGamesList

  const openDialog = (header, message, note = '', status = DIALOG_STATE.SORRY, buttons = []) => {
    store.ToasterStore.showDialog({ id: screenId, status, header, message, note, buttons })
  }

  const showServerFullDialog = useRef(() => {
    openDialog('accountApi.warning', 'accountApi.allTablesOccupied')
  }).current

  useEffect(() => {
    if (Object.keys(zoomTableData).length > 0 && zoomGameItem) {
      zoomGameBuyIn.current && zoomGameBuyIn.current.hide()
      setZoomTableData({})
      setOpeningTable(false)
    }
  }, [zoomTableData])

  useEffect(() => {
    if (Object.keys(openSelectedTable).length) {
      navigation.navigate('SwitchTabs', {
        screen: 'PokerTableMain',
        params: {
          openTableIds: [
            {
              roomId: openSelectedTable.roomId,
              serverAddress: openSelectedTable.serverAddress,
              newGameEngine: true,
              gameId: openSelectedTable.gameId,
              id: openSelectedTable.id.replaceAll(' ', '-') + uuid(),
              lobbyId: openSelectedTable.lobbyId,
            },
          ],
          disableAnimation: true,
        },
      })
      setOpenSelectedTable({})
    }
  }, [openSelectedTable])

  const showAlert = () => {
    Alert.alert(translate(`commonMessages.maximumTableOpened`), translate(`commonMessages.3TablesAllowed`), [
      {
        text: translate(`commonMessages.gotoMyTables`),
        onPress: () => {
          navigation.navigate('SwitchTabs', {
            screen: 'PokerTableMain',
            params: {
              openTableIds: null,
              disableAnimation: true,
            },
          })
        },
      },
      { text: translate(`commonMessages.continue`), onPress: () => {} },
    ])
  }

  const handleJoinZoomLobby = async (item) => {
    setZoomLobby(item.roomName, item.serverAddress)
    setZoomGameItem(item)
    if (store.isZoomLobbyConnected[item.serverAddress]) {
      const tables = store.PokerTables.openTables
      const joinedRooms = store.zoomLobbyConnector[item.serverAddress].sfs.getJoinedRooms()

      const activeTable = joinedRooms.find((table) => {
        const values = table.getVariable('GameRoomProperties')?._value
        return values && JSON.parse(values).configId === item.configId
      })

      if (!store.PokerTables.canJoinTables && !activeTable) {
        return showAlert()
      }
      const isOpenTableIndex = tables.findIndex((table) => table.roomId === activeTable?._name)

      if (isOpenTableIndex === -1) {
        await store.zoomLobbyConnector[item.serverAddress].joinRoomRequest(item.roomName)
      } else {
        setOpenSelectedTable({ ...tables[isOpenTableIndex] })
        if (isOpenTableIndex > -1) {
          return
        }
      }

    } else {
      await joinZoomLobby(item.roomName, item.serverAddress)
    }
    zoomGameBuyIn.current.show(item)
  }

  const onPress = useRef((item) => {
    if (item.listType === GAME_LIST_TYPE.ZOOM_GAME) {
      handleJoinZoomLobby(item)
    }
    else {
      trackCustomEvent(
        item.coinType === COIN_TYPE.CASH
          ? TRACK_EVENTS.CASH_STAKE_SELECTED
          : (isCashGames ? TRACK_EVENTS.CASH_LISTING_PRACTICE_STAKE_SELECTED : TRACK_EVENTS.PRACTICE_STAKE_SELECTED),
        store.AuthStore,
        { ...item },
      )
      navigation.navigate('HomeCashGamesItemModal', { item })
    }
  }).current

  const fetchData = useRef(async () => {
    await store.HomeCashGamesGroupsStore.fetch(gameListType)
  }).current

  const onRefresh = useRef(async () => {
    setRefreshing(true)
    fetchZoomList(GAME_LIST_TYPE.ZOOM_GAME)
    await fetchData()
    setRefreshing(false)
  }).current

  const onBackButtonPress = async () => {
    if (goBackRoute) {
      navigation.navigate(goBackRoute, goBackRouteParams)
    } else {
      navigation.dispatch((state) => (CommonActions.reset({ ...state, history: [] })))
      navigation.navigate('LobbyNavigator')
    }
  }

  useEffect(() => {
    if (store.PokerTables.isFocused && props?.route?.params?.from !== 'PokerTable') {
      InteractionManager.runAfterInteractions(() => {
        // For preventing crash when opening table using active badge in android
        setTimeout(() => {
          const popAction = StackActions.pop(1)
          navigation.dispatch(popAction)
        }, 200)
      })
    } else {
      navigation.setParams({ from: null } as never)
    }
  }, [store.PokerTables.isFocused])

  useEffect(() => {
    InteractionManager.runAfterInteractions(async () => {
      if (store.isLobbyConnected) {
        fetchZoomList(GAME_LIST_TYPE.ZOOM_GAME)
        await fetchData()
        setFetchingData(false)
      }
    })
  }, [store.isLobbyConnected])

  useEffect(() => {
    if (Device.isFree) {
      trackEventCleverTap(TRACK_EVENTS.FREE_GAMES_CLICK, store.AuthStore)
    }
    return () => {
      store.HomeCashGamesGroupsStore.clearList()
    }
  }, [])

  const onPressBuyIn = (buyInAmount) => {
    setOpeningTable(true)
    joinZoomGameRequest(buyInAmount, zoomGameItem.roomName, zoomGameItem.serverAddress)
  }

  const handleBuyInModal = () => {
    setOpeningTable(false)
    leaveZoomLobby()
  }

  const renderPopover = () => (
    <View style={styles.DropDownContentContainer}>
      {dropDownData.map(({ IconName, title, navigateTo, navigationParams }, index) => (
        <CustomTouchableOpacity key={`key-${index}`} style={styles.DropDownItem} onPress={() => { navigateTo && navigation.navigate(navigateTo, { title, ...navigationParams }); tooltipRef.current.toggleTooltip() } }>
          <Icon name={IconName} size={16} />
          <Text style={styles.DropDownText}>{title}</Text>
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
        backgroundColor={colors.palette.white}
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

  const keyExtractor = useRef((item, index) => item.id).current

  return (
    <View style={styles.Container}>
      <CustomImageBackground source={images['cash_background']} style={styles.ImageContainer}>
        {isCashGames ? (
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
            />
          </>
        ) : null}
        {cashGamesListBanners && showBanners && <TinyCarousel tournamentBanners={cashGamesListBanners} from={GAME_LIST_TYPE.CASH_GAME}/>}
        <View style={styles.ListContainer}>
          {isFailed && isZoomFailed ? (
            <GenericErrorLottie
              detail={translate(`emptyStateMessages.noInternetAvailable`)}
              actionText={translate(`emptyStateMessages.actionTextTryAgain`)}
              lottieSource={images['image_no_internet']}
              isLottie={false}
              isImage={true}
              onPress={fetchData}
            />
          ) : (
            <>
              <GameList
                isLoading={isLoading && isZoomLoading}
                isRefreshing={isRefreshing}
                isPlaceholderVisible={isFetchingData || isLoading}
                list={practiceGamesItem ? [practiceGamesItem, ...filteredList] : filteredList}
                onRefresh={onRefresh}
                onItemPress={onPress}
                showEmptyFooter={gameListType === GAME_LIST_TYPE.PRACTICE_GAME}
                keyExtractor={keyExtractor}
                gameListType={gameListType}
              />
            </>
          )}
        </View>
      </CustomImageBackground>
      <ZoomModalBuyIn
        ref={zoomGameBuyIn}
        onPress={onPressBuyIn}
        handleBuyInModal={handleBuyInModal}
        isLoading={openingTable}
      />
    </View>
  )
})
