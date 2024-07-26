import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { BackHandler, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { PortalHost } from '@gorhom/portal'

import { CustomTouchableOpacity, Icon, ScreenBlockerNew, StatusBar, TABS_TYPE } from '@components'
import { AppHaptics, checkIsAfter, Device, parseString, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTapWithJustExtraParams } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { FREEROLL_PRACTICE_TABS, GAME_LIST_TYPE, LOBBY_ID, TOURNEY_TYPE } from '@constants'
import { PUSHER_EVENT_CONSTANTS, ErrorHandler, PubSubService } from '@services'

import { CustomTabView } from '../../../components/custom-tab-view'
import { ScreenBlockerType } from '../../../components/screen-blocker/screen-blocker.props'

import { PokerTableViewOFC } from '../poker-table-view-ofc/poker-table-view-ofc'
import { PokerTableView } from '../poker-table-view/poker-table-view'

import { PokerTableViewTutorial } from '../poker-table-view-tutorial/poker-table-view-tutorial'

import { useGameSharedComponents } from './import/use-game-shared-components'
import { TableStub, TableTabs } from './components'
import { PokerGameUtils } from './utils'
import { PokerTableMainProps } from './poker-table-main.props'
import { styles } from './poker-table-main.styles'

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer((props) => {

  const hideHandHistoryModal = props?.route?.params?.hideHandHistoryModal ?? false

  const navigation = useNavigation()
  const store = useStores()

  const userId = store.AuthStore.userId
  const isTutorial = store.PokerTables.isTutorialActive
  const { missionsEnabled = false } = store.AppStaticConfigStore?.missionsConfig || {}

  const blockerRef = useRef<ScreenBlockerType>(null)
  const tableTabViewRef = useRef(null)
  const sharedComponents = useGameSharedComponents()

  const handleOpenMenu = useCallback(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const table = store.PokerTables.activeTable
    if ((table?.pingDisconnect || table?.isReconnecting) && !table?.isTableClosed) return
    const gameState = table?.c?.gameState
    if (gameState?.isBuyInOpen) {
      table.closeTableBuyIn()
    }

    if (gameState?.isOFC) {
      sharedComponents.componentsRef.ofcMenu.current?.show()
    } else {
      sharedComponents.componentsRef.menu.current?.show()
    }

    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_CLICKED, store.AuthStore, {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney,
    })
  }, [])

  const handleOpenStat = useCallback(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const table = store.PokerTables.activeTable
    if ((table?.pingDisconnect || table?.isReconnecting) && !table?.isTableClosed) return
    const gameState = table?.c?.gameState

    if (gameState?.isOFC) {
      sharedComponents?.componentsRef?.ofcStats?.current?.show()
    } else if (gameState?.isTourney) {
      sharedComponents?.componentsRef?.miniTourney?.current?.show()
    } else {
      sharedComponents?.componentsRef?.stats?.current?.show()
    }
    trackCustomEventFirebase(TRACK_EVENTS.GAME_STATS_CLICKED, store.AuthStore, {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney,
    })
  }, [])

  const handleOpenTable = useCallback(async (table) => {
    requestAnimationFrame(() => {
      const tableIndex = store.PokerTables.openTables.findIndex(openTable => openTable.id === table?.id)
      tableTabViewRef.current?.setActiveTabIndex(tableIndex, false)
    })
  }, [])

  const handleJoinSimilarTable = useRef(async () => {
    const activeTable = store.PokerTables?.activeTable
    if (!(activeTable?.pingDisconnect || activeTable?.isReconnecting)) {
      await PokerGameUtils.handleJoinSimilar(store, navigation, blockerRef)
    }
  }).current

  const onBlockerTimeout = useRef(() => {
    blockerRef.current?.showButton()
  }).current

  const onBlockerButtonPress = useRef(() => {
    const activeTable = store.PokerTables?.activeTable
    if (store.PokerTables.isTutorialActive) {
      store.AppStateStore.setTutorialCompleted(false)
      activeTable.setTableExiting(true)
      store.PokerTables.exitTable(activeTable, false)
      activeTable.toggleTutorialPlay(false)
    }
    store.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
    store.PokerTables.getUserJoinedRooms()
    store.PokerTables.clearNotReadyTables()
    blockerRef.current?.hideButton()
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  }).current

  const onActiveIndexChange = (index: string) => {
    store.PokerTables.setActiveTable(store.PokerTables.openTables[index])
  }

  useFocusEffect(
    useCallback(() => {
      store.setIsTableOpening(false)
      store.PokerTables.setOpenTablesInProgress(true)

      store.AudioPlayerStore.setForcePause(true)

      const openTableIds = props?.route?.params?.openTableIds?.filter(id => id) || []
      ErrorHandler.addBreadcrumb(`PokerTableMain::OPENING_TABLES, roomIds:  ${openTableIds.map((id) => id.roomId).join(', ')}`)

      if (openTableIds.length) {
        const tables = openTableIds.map((tableId) => store.PokerTables.openTable(tableId)).filter(table => !!table)
        store.PokerTables.setActiveTable(tables[tables.length - 1])
        handleOpenTable(tables[tables.length - 1])
      }
      store.PokerTables.setOpenTablesInProgress(false)

      return () => {
        store.AudioPlayerStore.setForcePause(false)
      }
    }, [props?.route?.params?.openTableIds]),
  )

  /**
   * Pusher Work
   */

  // For Leaderboard Rank Update on Table
  const processPusherEventAndDisplayRankOnTable = useRef((eventData: any) => {
    if (Object.keys(eventData).length > 0 && eventData.eventName === PUSHER_EVENT_CONSTANTS.PUSHER_LB_RANK_EVENT) {
      eventData = JSON.parse(eventData?.data)
      store.LeaderboardStore.setLeaderboardRankData(eventData)
      store.PokerTables?.openTables.forEach(table => {
        const gameState = table.c?.gameState
        const { isAllInFold, isZoomGame, gameBigBlind } = gameState
        const { big_blinds: bigBlinds = [], mini_game_type_ids: miniGameTypeIds = [], tournament_type_ids: tournamentTypeIds = [] } = eventData
        const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
        if (miniGameTypeIds?.includes(table.gameId) && bigBlinds?.includes(gameBigBlind) && tournamentTypeIds?.includes(tournamentTypeId)) {
          const { rank: userRank, paid_places: paidPlaces, promotion_name: promotionName, end_date: endDate, top_five: topFive = [] } = eventData
          if (checkIsAfter(endDate * 1000, Date.now() + 5000)) {
            table.c?.fireAnimationEvent('table-details-show-leaderboard-data', { userRank, paidPlaces, promotionName, topFive })
          }
        }
      })
    }
  }).current

  const processLeaderboardData = useRef((eventData: any) => {
    store.LeaderboardStore.updatePusherTableLeaderboardData(JSON.parse(eventData?.data))
  }).current

  // PUSHER_MY_MISSION_EARNED_COINS = 'my_mission_earned_coins',
  const processMyMissionCoinsEvent = useRef((eventData: any) => {
    if (eventData.eventName === PUSHER_EVENT_CONSTANTS.PUSHER_MY_MISSION_EARNED_COINS) {
      const allTargets = JSON.parse(eventData.data)
      store.UserStore.updateMyMissionEarnedCoins(allTargets)
    }
  }).current

  // 'user_mission_progress' -- updates data in chunk
  const processMissionsProgressEvent = useRef((eventData: any) => {
    store.MissionsStore.updateExistingMissionProgress(JSON.parse(eventData?.data))
  }).current

  // 'user-mission-assigned-task', -- findout
  const processNewMissionsAssigned = useRef((eventData: any) => {
    store.MissionsStore.addMissionAssignedViaPusher(JSON.parse(eventData?.data))
  }).current

  // 'all-user-mission-info' -- get all mission data from pusher
  const processPusherMissionInfoEvent = useRef((eventData: any) => {
    store.MissionsStore.updateUserMissionsInfo(JSON.parse(eventData?.data))
  }).current

  const processPusherCurrentOfcStats = useRef((eventData: any) => {
    store.MissionsStore.updateOfcRewardsStatus(JSON.parse(eventData?.data))
  }).current

  useEffect(() => {
    if (store.PokerTables?.openTables.length && store.PokerTables.isReady) {
      (async () => {
        const isSubscribed = await PubSubService.subscribeChannel(userId)
        if (isSubscribed && !store.PokerTables.activeTable?.isPracticeTable) {
          PubSubService.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_LB_RANK_EVENT, processPusherEventAndDisplayRankOnTable)
          PubSubService.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_LB_STATS, processLeaderboardData)
          PubSubService.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_MY_MISSION_EARNED_COINS, processMyMissionCoinsEvent)
          PubSubService.sendEvent(userId, PUSHER_EVENT_CONSTANTS.PUSHER_LB_GET_RANK_EVENT, {})
          PubSubService.sendEvent(userId, PUSHER_EVENT_CONSTANTS.PUSHER_LB_GET_ALL_ACTIVE_LB, {})
          if (store.PokerTables.activeTable.lobbyId === LOBBY_ID.OPEN_FACE) {
            PubSubService.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_CURRENT_OFC_STATS, processPusherCurrentOfcStats)
            PubSubService.sendEvent(userId, PUSHER_EVENT_CONSTANTS.PUSHER_JOIN_TABLE_OFC, {})
          }
        }
        if (missionsEnabled && isSubscribed) {
          PubSubService.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_MISSIONS_PROGRESS, processMissionsProgressEvent)
          PubSubService.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_NEW_MISSION_ASSIGNED, processNewMissionsAssigned)
          PubSubService.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_GET_MISSION_INFO, processPusherMissionInfoEvent)
          PubSubService.sendEvent(userId, PUSHER_EVENT_CONSTANTS.PUSHER_GET_MISSION_INFO, {})
        }
      })()
    } else if (store.PokerTables?.openTables.length === 0 || store.PokerTables.isReconnecting) {
      PubSubService?.unsubscribeChannel(userId)
    }
  }, [store.PokerTables?.openTables.length, store.PokerTables.isReady])

  useEffect(() => {
    ErrorHandler.addBreadcrumb(`PokerTableMain::MOUNT`)
    return () => {
      ErrorHandler.addBreadcrumb(`PokerTableMain::UNMOUNT`)
    }
  }, [])

  // Handling of reconnection for switch tables
  // Calling the getUserJoinedRooms which will get latest tables for switch
  useEffect(() => {
    if (store.PokerTables.isSwitchTableReconnecting) {
      store.PokerTables.getUserJoinedRooms(true)
    }
  }, [store.PokerTables.isSwitchTableReconnecting])

  // In case of PokerTable launched from hand player
  // Hand history modal must be visible, hide it to show poker table
  useFocusEffect(
    useCallback(() => {
      if (hideHandHistoryModal) {
        sharedComponents?.componentsRef.handHistory?.current?.hide()
      }
    }, [hideHandHistoryModal]),
  )

  useFocusEffect(
    useCallback(() => {
      ErrorHandler.addBreadcrumb(`PokerTableMain::FOCUS`)
      store.PokerTables.setFocused(true)

      return () => {
        ErrorHandler.addBreadcrumb(`PokerTableMain::BLUR`)
        store.PokerTables.setFocused(false)
      }
    }, []),
  )

  useFocusEffect(
    useCallback(() => {
      const table = store.PokerTables.activeTable
      const gameState = table?.c?.gameState

      const hardwareBackAction = () => {
        if (gameState?.isFreeRollTourney) {
          navigation.navigate('HomePracticeGames', { from: 'PokerTable' })
        } else if (gameState?.isSng) {
          navigation.navigate('HomeSitAndGo', { from: 'PokerTable' })
        } else if (gameState?.isTourney) {
          navigation.navigate('HomeTourney', { from: 'PokerTable' })
        } else if (gameState?.isPrivateTable) {
          navigation.navigate('HomePrivateGames')
        } else if (gameState?.isPracticeGame) {
          navigation.navigate('HomePracticeGames', { tab: FREEROLL_PRACTICE_TABS.practice.name, from: 'PokerTable' })
        } else if (store.PokerTables.isTutorialActive) {
          table.c?.fireAnimationEvent('table-open-close-tutorial-modal')
        }
        else {
          navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
        }
        return true
      }

      const backHandler = BackHandler.addEventListener('hardwareBackPress', hardwareBackAction)

      return () => {
        backHandler.remove()
      }
    }, []),
  )

  useFocusEffect(
    useCallback(() => {
      if (!store.PokerTables.isReady) {
        ErrorHandler.addBreadcrumb(`PokerTableMain::BLOCK`)
        if (store.PokerTables.isReplacingTable) {
          blockerRef.current?.show('Shifting to new table...')
        } else if (store.PokerTables.isCannotConnect) {
          blockerRef.current?.show('Cannot connect...')
        } else if (store.PokerTables.isReconnecting) {
          // TODO [Bhavya] - Confirm if event need to be sent for ping disconnect
          trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.TABLE_DISCONNECTED, store.AuthStore, {
            tables: JSON.stringify(store.PokerTables.openTables
              .filter((table) => table.isReconnecting)
              .map((table) => ({ roomId: table.roomId, lobbyId: table.lobbyId, serverAddress: table.serverAddress }))),
            userName: parseString(store.AuthStore?.userNickname),
            userId: parseString(store.AuthStore?.userId),
          })
        } else if (!store.PokerTables.isJoinSimilarInProgress) {
          blockerRef.current?.show('Initializing...')
        } else if (store.PokerTables.isJoiningSimilarTable) {
          blockerRef.current?.show('Joining a table...')
        }
      } else if (store.PokerTables.blocksReady || !store.PokerTables.openTables.length) {
        ErrorHandler.addBreadcrumb(`PokerTableMain::UNBLOCK`)
        store.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
        blockerRef.current?.hide()
      }
    }, [
      store.PokerTables.isReady,
      store.PokerTables.isReconnecting,
      store.PokerTables.isCannotConnect,
      store.PokerTables.blocksReady,
      store.PokerTables.isReplacingTable,
      store.PokerTables.openTables.length,
      store.PokerTables.isJoiningSimilarTable,
    ]),
  )

  useEffect(() => {
    const activeTable = store.PokerTables.activeTable

    if (store.PokerTables.isTutorialActive && activeTable?.showingBlocker) {
      blockerRef.current?.show('Initializing...')
    } else if (store.PokerTables.isTutorialActive && !activeTable?.showingBlocker) {
      blockerRef.current?.hide()
    }
  }, [store.PokerTables.activeTable?.showingBlocker])

  const renderTable = useRef(({ item }) => {
    const tableIndex = store.PokerTables.openTables.findIndex(openTable => openTable.id === item.id)
    if (item.lobbyId === LOBBY_ID.OPEN_FACE) {
      return <PokerTableViewOFC key={item.id} tableIndex={tableIndex} sharedComponents={sharedComponents.componentsRef} hideAllModals={sharedComponents.hideAllModals}/>
    }
    return <PokerTableView key={item.id} roomId={item.roomId} sharedComponents={sharedComponents.componentsRef} handleJoinSimilarTable={handleJoinSimilarTable} hideAllModals={sharedComponents.hideAllModals} />
  }).current

  const TabsComponent = useMemo(() => {
    return <TableTabs ref={sharedComponents.componentsRef.tableTabs} onJoinSimilarPress={handleJoinSimilarTable} handleOpenTable={handleOpenTable} />
  }, [])

  const tables = useMemo(() => {
    if(store.PokerTables.openTables.length) {
      if (isTutorial){
        return <PokerTableViewTutorial key={store.PokerTables.openTables[0].id} roomId={store.PokerTables.openTables[0].id} sharedComponents={sharedComponents.componentsRef} />
      }
      return (
        <CustomTabView
          ref={tableTabViewRef}
          tabsData={store.PokerTables.openTables}
          renderScreen={renderTable}
          isCircular={true}
          tabsType={Device.isRelease ? (Device.isIOS ? TABS_TYPE.REANIMATED_GESTURE : TABS_TYPE.REANIMATED) : store.DebuggerStore.selectedTabsType}
          onActiveIndexChange={onActiveIndexChange}
          TabsComponent={TabsComponent}
        />
      )
    }

    return <TableStub />

  }, [store.PokerTables.openTables.length])

  return (
    <View style={styles.Container}>
      <StatusBar barStyle={'light-content'} translucent={true} animated={true} hidden={true} />

      {tables}

      {!isTutorial ? (
        <>
          <CustomTouchableOpacity testID='game-table-menu-icon' style={styles.TableTopMenuButtonMenu} onPress={handleOpenMenu}>
            <Icon name={'table-menu'} size={26} color={colors.palette.whiteFF} />
          </CustomTouchableOpacity>

          {store.PokerTables.openTables.length ? (
            <CustomTouchableOpacity testID='game-table-stats-icon' style={styles.TableTopMenuButtonStat} onPress={handleOpenStat}>
              <Icon name={'table-stats'} size={26} color={colors.palette.whiteFF} />
            </CustomTouchableOpacity>
          ) : null}
        </>
      ) : null}

      {sharedComponents.modals}

      <ScreenBlockerNew
        ref={blockerRef}
        onOpen={sharedComponents.hideAllModals}
        timeout={15000}
        onTimeout={onBlockerTimeout}
        buttonText={translate('pokerTable.retry')}
        onButtonPress={onBlockerButtonPress}
        backgroundColor={colors.palette.black00D9}
      />
      <PortalHost name={"PokerTableMain"} />
      <PortalHost name={"FantasyScreenOFC"} />
    </View>
  )
})
