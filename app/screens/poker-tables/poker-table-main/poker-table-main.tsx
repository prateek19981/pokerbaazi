import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { Alert, BackHandler, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'

import { CustomTouchableOpacity, Icon, ScreenBlocker, StatusBar, TABS_TYPE } from '@components'
import { AppHaptics, Device, Logger, TRACK_EVENTS, trackCustomEventFirebase, trackEventCleverTap, checkIsAfter } from '@utils'
import { useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import {
  FREEROLL_PRACTICE_TABS,
  GAME_LIST_TYPE,
  LOBBY_ID,
  MAX_OPEN_TABLES,
  TOURNEY_TYPE,
} from '@constants'

import { PokerTableView } from '../poker-table-view/poker-table-view'
import { PokerTableViewTutorial } from '../poker-table-view-tutorial/poker-table-view-tutorial'
import { TableStub } from './components/table-stub/table-stub'
import { useGameSharedComponents } from './import/use-game-shared-components'

import { PokerTableMainProps } from './poker-table-main.props'
import { styles } from './poker-table-main.styles'
import { CustomTabView } from '../../../components/custom-tab-view'
import { ScreenBlockerType } from '../../../components/screen-blocker/screen-blocker.props'
import { PubSubServiceAdapter, ACTIVE_SERVICE, PUSHER_EVENT_CONSTANTS } from '@services'
import { PortalHost } from '@gorhom/portal'

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer((props) => {

  const isTutorial = props?.route?.params?.openTableIds?.[0]?.showTutorial || false
  const hideHandHistoryModal = props?.route?.params?.hideHandHistoryModal ?? false

  const store = useStores()
  const userId = store.AuthStore.userId
  const navigation = useNavigation()
  const blockerRef = useRef<ScreenBlockerType>(null)
  const tableTabViewRef = useRef(null)
  const sharedComponents = useGameSharedComponents()
  // This monitors game table tab switching, tracks in-between-tables state
  // and supports 60-FPS accuracy. In case user is swiping in-between tables,
  // two tables will play animations simultaneously, so there is an illusion
  // of an infinitely playing animations. Once the last pixel of any table
  // becomes invisible, that table immediately switches into a queued mode.
  const onActiveScreenChange = useCallback((activeScreens: number[]) => {
    store.PokerTables.openTables.forEach((table, index) => {
      table.setForceActive(activeScreens.includes(index))
    })
  }, [])

  const handleOpenMenu = useCallback(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const table = store.PokerTables.activeTable
    const gameState = table?.c?.gameState
    if (gameState?.isBuyInOpen) {
      table.closeTableBuyIn()
    }
    sharedComponents.componentsRef.menu.current?.show()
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
    const gameState = table?.c?.gameState
    if (gameState?.isTourney) {
      sharedComponents?.componentsRef?.miniTourney?.current?.show()
    } else {
      sharedComponents?.componentsRef?.stats?.current?.show(gameState)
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
      const tableIndex = store.PokerTables.openTables.findIndex(openTable => openTable.id === table.id)
      tableTabViewRef.current?.setActiveTabIndex(tableIndex)
    })
  }, [])

  const showJoinSimilarError = useRef((errorMessage?:string) => {
    Alert.alert(
      'Information',
      errorMessage || 'No similar table found!',
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Lobby",
          style: "default",
          onPress: () => {
            const table = store.PokerTables.activeTable
            const gameState = table?.c?.gameState
            if (gameState?.isPracticeGame) {
              navigation.navigate('HomePracticeGames', { gameListType: GAME_LIST_TYPE.PRACTICE_GAME, from: 'PokerTable' })
            } else {
              navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
            }
          }
        }
      ]
    )
  }).current

  const handleJoinTable = useRef(async () => {
    const table = store.PokerTables.activeTable
    if (store.PokerTables.openTables.length < MAX_OPEN_TABLES) {
      const gameState = table?.c?.gameState
      if (gameState?.isFreeRollTourney) {
        navigation.navigate('HomePracticeGames', { from: 'PokerTable' })
      } else if (gameState?.isSng) {
        navigation.navigate('HomeSitAndGo', { from: 'PokerTable' })
      } else if (gameState?.isTourney) {
        navigation.navigate('HomeTourney', { from: 'PokerTable' })
      } else if (gameState?.isPrivateTable) {
        navigation.navigate('HomePrivateGames')
      } else if (table?.newGameEngine) {
        store.PokerTables.setJoinSimilarInProgress(true)
        const joinSimilarResponse = await store.PokerTables.activeTable.joinSimilarTable()
        if (joinSimilarResponse.isSuccess && !table.isZoom && blockerRef.current) {
          if (table.isTableAllInFold) {
            store.AppStateStore.updateAoFBuyInCount()
          }
          await blockerRef.current.show('Joining a table...')
        }
        store.PokerTables.setJoinSimilarInProgress(false)
        if (joinSimilarResponse?.errorCode) {
          showJoinSimilarError(joinSimilarResponse?.message)
        } else if (joinSimilarResponse?.navigateToLobby) {
          navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
        }
      }
      else {
        store.PokerTables.setJoinSimilarInProgress(true)
        const table = await store.PokerTables.joinTable()
        if (!table) {
          store.PokerTables.setJoinSimilarInProgress(false)
          showJoinSimilarError()
        } else {
          blockerRef.current?.show('Joining a table...')
          store.PokerTables.setJoinSimilarInProgress(false)
          store.PokerTables.setActiveTable(table)
        }
      }
      trackEventCleverTap(TRACK_EVENTS.GAME_JOIN_SIMILAR_CLICKED, store.AuthStore, {
        miniGameTypeId: store.PokerTables.activeTable?.gameId,
        bigBlind: gameState?.gameBigBlind,
        gameNumberOfSeats: gameState?.gameNumberOfSeats,
        isFreeRollTourney: gameState?.isFreeRollTourney,
        isPracticeGame: gameState?.isPracticeGame,
        isPrivateTable: gameState?.isPrivateTable,
        isSng: gameState?.isSng,
        isTournament: gameState?.isTourney,
      })
    }
  }).current

  const onBlockerTimeout = useRef(() => {
    blockerRef.current?.showButton()
  }).current

  const onBlockerButtonPress = useRef(() => {
    const activeTable = store.PokerTables?.activeTable
    if (activeTable?.isTutorial) {
      store.AppStateStore.setTutorialCompleted(false)
      activeTable.setTableExiting(true)
      store.PokerTables.exitTable(activeTable, false)
      activeTable.toggleTutorialPlay(false)
    }
    store.sfsMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
    store.PokerTables.setLoadUserTables(true)
    store.PokerTables.clearNotReadyTables()
    blockerRef.current?.hideButton()
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  }).current

  const onActiveIndexChange = (index) => {
    store.PokerTables.setActiveTable(store.PokerTables.openTables[index])
  }

  useFocusEffect(
    useCallback(() => {
      store.PokerTables.setOpenTablesInProgress(true)

      store.AudioPlayerStore.setForcePause(true)

      const openTableIds = props?.route?.params?.openTableIds || []
      Logger.log(
          `${Date.now()}, 'PokerTableMain - OPENING TABLES, roomIds:  ${openTableIds
            .map((id) => id.roomId)
            .join(', ')}`,
      )
      if (openTableIds.length) {
        const tables = openTableIds.map((tableId) => store.PokerTables.openTable(tableId))
        store.PokerTables.setActiveTable(tables[tables.length - 1])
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
          const { rank: userRank, paid_places: paidPlaces, promotion_name: promotionName, end_date: endDate } = eventData
          if (checkIsAfter(endDate * 1000, Date.now() + 5000)) {
            table.c?.fireAnimationEvent('table-details-show-leaderboard-data', { userRank, paidPlaces, promotionName })
          }
        }
      })
    }
  }).current

  const processLeaderboardData = useRef((eventData: any) => {
    store.LeaderboardStore.updatePusherTableLeaderboardData(JSON.parse(eventData?.data))
  }).current

  const processMyMissionCoinsEvent = useRef((eventData: any) => {
    if (eventData.eventName === PUSHER_EVENT_CONSTANTS.PUSHER_MY_MISSION_EARNED_COINS) {
      const allTargets = JSON.parse(eventData.data)
      store.UserStore.updateMyMissionEarnedCoins(allTargets)
    }
  }).current

  const processMissionsProgressEvent = useRef((eventData: any) => {
    store.MissionsStore.updateUserMission(JSON.parse(eventData?.data))
  }).current

  const processNewMissionsAssigned = useRef((eventData: any) => {
    store.MissionsStore.updateNewUserMission(JSON.parse(eventData?.data))
  }).current

  const processPusherMissionInfoEvent = useRef((eventData: any) => {
    store.MissionsStore.updateUserMissionsInfo(JSON.parse(eventData?.data))
  }).current

  useEffect(() => {
    const service = PubSubServiceAdapter.getInstance(ACTIVE_SERVICE)
    if (store.PokerTables?.openTables.length && store.PokerTables.isReady) {
      (async () => {
        const isSubscribed = await service.subscribeChannel(userId)
        if (isSubscribed && !store.PokerTables.activeTable?.isPracticeTable) {
          service.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_LB_RANK_EVENT, processPusherEventAndDisplayRankOnTable)
          service.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_LB_STATS, processLeaderboardData)
          service.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_MY_MISSION_EARNED_COINS, processMyMissionCoinsEvent)
          service.sendEvent(userId, PUSHER_EVENT_CONSTANTS.PUSHER_LB_GET_RANK_EVENT, {})
          service.sendEvent(userId, PUSHER_EVENT_CONSTANTS.PUSHER_LB_GET_ALL_ACTIVE_LB, {})
        }
        if (isSubscribed && store.AppStateStore.isUserEligibleForMissions) {
          service.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_MISSIONS_PROGRESS, processMissionsProgressEvent)
          service.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_NEW_MISSION_ASSIGNED, processNewMissionsAssigned)
          service.subscribeEvent(PUSHER_EVENT_CONSTANTS.PUSHER_GET_MISSION_INFO, processPusherMissionInfoEvent)
          service.sendEvent(userId, PUSHER_EVENT_CONSTANTS.PUSHER_GET_MISSION_INFO, {})
        }
      })()
    } else if (store.PokerTables?.openTables.length === 0 || store.PokerTables.isReconnecting) {
      service?.unsubscribeChannel(userId)
    }
  }, [store.PokerTables?.openTables.length, store.PokerTables.isReady])

  useEffect(() => {
    Logger.log(`PokerTableMain - MOUNT`)
    return () => {
      Logger.log(`PokerTableMain - UNMOUNT`)
    }
  }, [])

  // Incase of PokerTable launched from hand player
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
      Logger.log(`PokerTableMain - FOCUS`)
      store.PokerTables.setFocused(true)

      return () => {
        Logger.log(`PokerTableMain - BLUR`)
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
        } else if (gameState?.isTutorial) {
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
        Logger.log(`PokerTableMain - BLOCK`)
        if (store.PokerTables.isReplacingTable) {
          blockerRef.current?.show('Shifting to new table...')
        } else if (store.PokerTables.isCannotConnect) {
          blockerRef.current?.show('Cannot connect...')
        } else if (store.PokerTables.isReconnecting) {
          blockerRef.current?.show('Reconnecting...')
        } else if (!store.PokerTables.isJoinSimilarInProgress) {
          blockerRef.current?.show('Initializing...')
        } else if (store.PokerTables.isJoiningSimilarTable) {
          blockerRef.current?.show('Joining a table...')
        }
      } else if (store.PokerTables.blocksReady || !store.PokerTables.openTables.length) {
        Logger.log(`PokerTableMain - UNBLOCK`)
        store.sfsMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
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

    if (activeTable?.isTutorial && activeTable?.showingBlocker) {
      blockerRef.current?.show('Initializing...')
    } else if (activeTable?.isTutorial && !activeTable?.showingBlocker) {
      blockerRef.current?.hide()
    }
  }, [store.PokerTables.activeTable?.showingBlocker])

  const renderTable = useRef(({ item }) => {
    if (item.lobbyId === LOBBY_ID.TUTORIAL) {
      return <PokerTableViewTutorial key={item.id} roomId={item.roomId} sharedComponents={sharedComponents.componentsRef} />
    }
    return <PokerTableView key={item.id} roomId={item.roomId} sharedComponents={sharedComponents.componentsRef} />
  }).current

  const tables = useMemo(() => {
    // Commented by Bhupendra Joshi to fix the rendering on tab view without screens
    // Why this commented check is required?
    // We can remove this after testing
    return !store.PokerTables.openTables.length /* && !store.PokerTables.openTablesInProgress */ ? (
      <TableStub />
    ) : (
      <CustomTabView
        ref={tableTabViewRef}
        tabsData={store.PokerTables.openTables}
        renderScreen={renderTable}
        isCircular={true}
        tabsType={Device.isRelease ? Device.isIOS ? TABS_TYPE.REANIMATED_GESTURE : TABS_TYPE.REANIMATED : store.DebuggerStore.selectedTabsType}
        onActiveIndexChange={onActiveIndexChange}
        renderTabs={
        isTutorial
          ? () => null
          : props => sharedComponents.tableTabs({ ...props, handleOpenTable, onActiveScreenChange, handleJoinSimilarTable: handleJoinTable })
        }
      />
    )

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

      <ScreenBlocker
        ref={blockerRef}
        onOpen={sharedComponents.hideAllModals}
        timeout={15000}
        onTimeout={onBlockerTimeout}
        buttonText={translate('pokerTable.retry')}
        onButtonPress={onBlockerButtonPress}
        backgroundColor={colors.palette.black00D9}
      />
        <PortalHost name={"PokerTableMain"} />
    </View>
  )
})
