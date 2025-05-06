import { getImage } from '@assets'
import React, { useCallback, useEffect, useMemo, useRef } from 'react'
import { BackHandler, View } from 'react-native'
import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { observer } from 'mobx-react-lite'
import { PortalHost } from '@gorhom/portal'

import { CustomImage, CustomTouchableOpacity, ScreenBlockerNew, ScreenBlockerRef, StatusBar, TABS_TYPE } from '@components'
import {
  AppHaptics,
  delay,
  Device,
  GameLobbyUtils,
  Logger,
  parseString,
  TRACK_EVENTS,
  trackCustomEventFirebase,
  trackEventCleverTapWithJustExtraParams,
  transformStatsEventResponse
} from '@utils'
import { IAICMemberData, PokerTableType, useStores } from '@models'
import { colors } from '@theme'
import { translate } from '@translate'
import { FREEROLL_PRACTICE_TABS, GAME_LIST_TYPE, LOBBY_ID, TOURNEY_TYPE } from '@constants'
import { EVENT_CONSTANTS, ErrorHandler, GameState, PubSubService } from '@services'

import { CustomTabView } from '../../../components/custom-tab-view'
import { Environment } from '../../../models/environment'

import { PokerTableViewOFC } from '../poker-table-view-ofc/poker-table-view-ofc'
import { PokerTableView } from '../poker-table-view/poker-table-view'

import { PokerTableViewTutorial } from '../poker-table-view-tutorial/poker-table-view-tutorial'

import { useGameSharedComponents } from './import/use-game-shared-components'
import { TableStub, TableTabs } from './components'
import { PokerGameUtils } from './utils'
import { PokerTableMainProps } from './poker-table-main.props'
import { styles } from './poker-table-main.styles'
import { FestivalIcon } from '../poker-table-view/components/festival-icon'
import { AicPowerUpRocket } from '../poker-table-view/blocks/block-all-in-club'
import { POWER_UP_FINISH_DURATION } from '../poker-modals/poker-modal-power-up/poker-modal-power-up'

interface TabViewRef {
  setActiveTabIndex: (index: number, animated: boolean) => void
}

export const PokerTableMain: React.FunctionComponent<PokerTableMainProps> = observer((props) => {
  const hideHandHistoryModal = props?.route?.params?.hideHandHistoryModal ?? false

  const navigation = useNavigation()
  const store = useStores()

  const isTutorial = store.PokerTables.isTutorialActive
  const { missionsEnabled = false } = store.AppStaticConfigStore?.missionsConfig || {}

  const { isEnabled: areFestivitiesEnabled, enabledLobbyTypes } = store.AppStaticConfigStore?.festivitiesConfig || {}
  const displayFestivities = areFestivitiesEnabled && enabledLobbyTypes && enabledLobbyTypes.includes(store.PokerTables.activeTable?.lobbyId as number)

  const table = store.PokerTables?.activeTable as PokerTableType
  const gameState = table?.c?.gameState as GameState
  const displayNewDot = store.AppStaticConfigStore?.newEvIRitConfig?.isNewEvIRitUiEnabled
    && (
      (store.AppStateStore?.showNewEvConfig && gameState?.ngeGameConfig?.upperThresholdPotEv)
      ||
      (store.AppStateStore?.showNewIRitConfig && gameState?.ngeGameConfig?.upperThresholdPotRit)
    )
    && new Date(store.AppStaticConfigStore?.newEvIRitConfig?.newSpecsDeadlineDate).getTime() >= Date.now()

  const blockerRef = useRef<ScreenBlockerRef>(null)
  const tableTabViewRef = useRef<TabViewRef>(null)
  const activeTableIndex = useRef(0)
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
      sharedComponents.componentsRef.menu.current?.show(store.PokerTables.openTables[activeTableIndex.current] as PokerTableType)
    }

    trackCustomEventFirebase(TRACK_EVENTS.GAME_MENU_CLICKED, store.AuthStore, {
      miniGameTypeId: table?.gameId,
      bigBlind: gameState?.gameBigBlind,
      gameNumberOfSeats: gameState?.gameNumberOfSeats,
      isFreeRollTourney: gameState?.isFreeRollTourney,
      isPracticeGame: gameState?.isPracticeGame,
      isPrivateTable: gameState?.isPrivateTable,
      isSng: gameState?.isSng,
      isTournament: gameState?.isTourney
    })
  }, [
    store.PokerTables.activeTable,
    sharedComponents.componentsRef.menu,
    sharedComponents.componentsRef.ofcMenu,
    store.AuthStore,
    store.PokerTables.isVibrationSelected
  ])

  const handleOpenStat = useCallback(() => {
    store.PokerTables.isVibrationSelected && AppHaptics.impactAsync(AppHaptics.ImpactFeedbackStyle.Light)
    const table = store.PokerTables.activeTable as PokerTableType
    if ((table?.pingDisconnect || table?.isReconnecting) && !table?.isTableClosed) return
    const gameState = table?.c?.gameState

    if (gameState?.isOFC) {
      sharedComponents?.componentsRef?.ofcStats?.current?.show()
    } else if (gameState?.isTourney) {
      if (table.newGameEngine) {
        sharedComponents?.componentsRef?.miniTourneyV2?.current?.show()
      } else {
        sharedComponents?.componentsRef?.miniTourney?.current?.show()
      }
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
      isTournament: gameState?.isTourney
    })
  }, [
    sharedComponents?.componentsRef?.miniTourney,
    sharedComponents?.componentsRef?.miniTourneyV2,
    sharedComponents?.componentsRef?.ofcStats,
    sharedComponents?.componentsRef?.stats,
    store.AuthStore,
    store.PokerTables.activeTable,
    store.PokerTables.isVibrationSelected
  ])

  const handleOpenTable = useCallback((table: PokerTableType): void => {
    requestAnimationFrame(() => {
      const tableIndex = store.PokerTables.openTables.findIndex((openTable: PokerTableType) => openTable.id === table?.id)
      activeTableIndex.current = tableIndex
      tableTabViewRef.current?.setActiveTabIndex(tableIndex, false)
    })
  }, [])

  const handleJoinSimilarTable = useRef(async () => {
    const activeTable = store.PokerTables?.activeTable

    const { isRestricted } = store.AppStateStore.getUserStateRestrictedInfo()
    if (!activeTable?.c?.gameState?.isPracticeGame && isRestricted) {
      GameLobbyUtils.showStateBannedError()
      return
    }

    if (!(activeTable?.pingDisconnect || activeTable?.isReconnecting)) {
      await PokerGameUtils.handleJoinSimilar(store, navigation, blockerRef)
    }
  }).current

  const onBlockerTimeout = useRef(() => {
    blockerRef.current?.showButton()
  }).current

  const onBlockerButtonPress = useRef(() => {
    const activeTable = store.PokerTables?.activeTable
    if (store.PokerTables.isTutorialActive && activeTable) {
      store.AppStateStore.setTutorialCompleted(false)
      activeTable.setTableExiting(true)
      store.PokerTables.exitTable(activeTable, false)
      activeTable.toggleTutorialPlay?.(false)
    }
    Environment.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
    store.PokerTables.getUserJoinedRooms()
    store.PokerTables.clearNotReadyTables()
    blockerRef.current?.hideButton()
    navigation.navigate('HomeNavigator', { screen: 'LobbyNavigator' })
  }).current

  const onActiveIndexChange = (index: string): void => {
    activeTableIndex.current = Number(index)
    store.PokerTables.setActiveTable(store.PokerTables.openTables[index])
  }

  const showScreenBlocker = useCallback(
    (message: string): void => {
      blockerRef.current?.show(message)
      store.PokerTables.setScreenBlockerVisible(true)
    },
    [store.PokerTables]
  )

  const hideScreenBlocker = useCallback((): void => {
    blockerRef.current?.hide()
    store.PokerTables.setScreenBlockerVisible(false)
  }, [store.PokerTables])

  useFocusEffect(
    useCallback(() => {
      store.setIsTableOpening(false)
      store.PokerTables.setOpenTablesInProgress(true)

      store.AudioPlayerStore.setForcePause(true)

      const openTableIds = props?.route?.params?.openTableIds?.filter((id) => id) || []
      ErrorHandler.addBreadcrumb(`PokerTableMain::OPENING_TABLES, roomIds:  ${openTableIds.map((id) => id.roomId).join(', ')}`)
      if (!store.PokerTables?.openTables?.length && openTableIds.length > 3) {
        GameLobbyUtils.showMaxTableLimitExceedAlert()
      }
      if (openTableIds.length) {
        requestAnimationFrame(() => {
          const tables = openTableIds.map((tableId) => store.PokerTables.openTable(tableId)).filter((table) => !!table)
          const activeTable = tables[tables.length - 1]
          store.PokerTables.setActiveTable(activeTable)
          handleOpenTable(activeTable)

          store.PokerTables.setOpenTablesInProgress(false)
        })
      } else {
        store.PokerTables.setOpenTablesInProgress(false)
      }

      return (): void => {
        store.AudioPlayerStore.setForcePause(false)
      }
    }, [props?.route?.params?.openTableIds])
  )

  const processPusherEvent = useRef<PubSubEventCallbackType>((channelName, eventName, eventData) => {
    if (!eventName || !eventData) return

    if (eventName === EVENT_CONSTANTS.CURRENT_LEADERBOARD_RANK) {
      store.PokerTables?.openTables.forEach((table: PokerTableType) => {
        if (
          table.isLeaderboardEnabled &&
          eventData.mini_game_type_ids?.includes(table.gameId) &&
          eventData.big_blinds?.includes(table.c?.gameState?.gameBigBlind)
        ) {
          table.c?.fireAnimationEvent('table-details-show-leaderboard-data', eventData)
          table.c?.fireAnimationEvent('table-player-update-leaderboard-rank', eventData)
          table.setLbCurrentRank(eventData.rank || 0)
        }
      })
    } else if (eventName === EVENT_CONSTANTS.LEADERBOARD_TOP_PLAYERS) {
      store.PokerTables.openTables.forEach((table: PokerTableType) => {
        if (
          table.isLeaderboardEnabled &&
          eventData.mini_game_type_ids?.includes(table.gameId) &&
          eventData.big_blinds?.includes(table.c?.gameState?.gameBigBlind)
        ) {
          table.c?.fireAnimationEvent('table-player-update-leaderboard-rank', eventData)
        }
      })
    } else if (eventName === EVENT_CONSTANTS.LEADERBOARD_WINNERS) {
      PubSubService.sendEvent(store.AuthStore.userId, EVENT_CONSTANTS.ALL_ACTIVE_LB_DATA)

      // Deleting current user from winners list if that user is excluded from showing winner animation
      const currentUser = eventData.winners_list[store.AuthStore.userId]
      if (currentUser?.is_excluded_from_prize) {
        delete eventData.winners_list[store.AuthStore.userId]
      }

      store.PokerTables.openTables.forEach((table: PokerTableType) => {
        if (
          table.isLeaderboardEnabled &&
          eventData.mini_game_type_ids?.includes(table.gameId) &&
          eventData.big_blinds?.includes(table.c?.gameState?.gameBigBlind)
        ) {
          eventData.timestamp = Date.now()

          // Resetting previous leaderboard data
          table.c?.fireAnimationEvent('table-player-update-leaderboard-rank', {})
          table.c?.fireAnimationEvent('table-details-reset-leaderboard-data', {})

          table.setLbWinnerData(eventData)
        }
      })
    } else if (eventName === EVENT_CONSTANTS.CURRENT_LEADERBOARD_STATS) {
      const channelsToSubscribe: Set<string> = new Set()
      const channelsToUnsubscribe: Set<string> = new Set()

      store.PokerTables?.openTables.forEach((table: PokerTableType) => {
        if (table.isLeaderboardEnabled) {
          const leaderboard = eventData.find(
            (leaderboard: LeaderboardEventDataType) =>
              leaderboard?.mini_game_type_ids?.includes(table.gameId) && leaderboard.big_blinds?.includes(table.c?.gameState?.gameBigBlind)
          )
          if (leaderboard) {
            table.c?.fireAnimationEvent('table-details-show-leaderboard-data', leaderboard)
            table.c?.fireAnimationEvent('table-player-update-leaderboard-rank', leaderboard)
            table.setLbCurrentRank(leaderboard.rank || 0)

            channelsToSubscribe.add(leaderboard.public_channel)
            const { gameBigBlind, isAllInFold, isZoomGame } = table.c?.gameState || {}
            const tournamentTypeId = isAllInFold ? TOURNEY_TYPE.ALL_IN : isZoomGame ? TOURNEY_TYPE.ZOOM : TOURNEY_TYPE.CASH
            const transformedData: LeaderboardDataType = transformStatsEventResponse(leaderboard)
            transformedData.bigBlind = gameBigBlind
            transformedData.tournamentTypeId = tournamentTypeId
            transformedData.miniGameTypeId = table.gameId
            table.setLeaderboardData(transformedData)
          }
        }
      })

      eventData.forEach((leaderboard: ObjectType) => {
        if (!channelsToSubscribe.has(leaderboard.public_channel)) {
          channelsToUnsubscribe.add(leaderboard.public_channel)
        }
      })

      Logger.log(
        `PokerTableMain::processPusherEvent - channelsToSubscribe: ${channelsToSubscribe} channelsToUnsubscribe: ${channelsToUnsubscribe}`
      )
      Array.from(channelsToUnsubscribe).forEach((channel) => PubSubService.unsubscribePublicChannel(channel))
      Array.from(channelsToSubscribe).forEach((channel) => PubSubService.subscribePublicChannel(channel))
    } else if (eventName === EVENT_CONSTANTS.CURRENT_OFC_STATS) {
      store.MissionsStore.updateOfcRewardsStatus(eventData)
    } else if (eventName === EVENT_CONSTANTS.MY_MISSION_EARNED_COINS) {
      store.PersonalisedTargetStoreV2.updateMyMissionEarnedCoins(eventData)
    } else if (eventName === EVENT_CONSTANTS.USER_MISSION_PROGRESS) {
      store.MissionsStore.updateExistingMissionProgress(eventData)
    } else if (eventName === EVENT_CONSTANTS.USER_MISSION_ASSIGNED_TASK) {
      store.MissionsStore.addMissionAssignedViaPusher(eventData)
    } else if (eventName === EVENT_CONSTANTS.ALL_USER_MISSION_INFO) {
      store.MissionsStore.updateUserMissionsInfo(eventData)
    }
  }).current

  useEffect(() => {
    if (store.PokerTables?.openTables.length) {
      ; ((): void => {
        if (store.PokerTables.isReady) {
          PubSubService.subscribeEvents(processPusherEvent)
          if (store.PokerTables.isLeaderboardTableOpen) {
            PubSubService.sendEvent(EVENT_CONSTANTS.JOIN_TABLE)
            PubSubService.sendEvent(EVENT_CONSTANTS.ALL_ACTIVE_LB_DATA)
          }

          // subscribe common:pb_public_notifications Centrifuge
          PubSubService.subscribeEvent('common:pb_public_notifications', async ({ data: eventData }) => {
            const { userId, aicActiveMember, aicExpiryDate, powerUpActive, powerUpExpiryTime } = eventData.data
            if (userId === store.AuthStore.userId) {
              // [Manish] wait for finishing of self power-up animation
              await delay(POWER_UP_FINISH_DURATION)
            }
            const aicMembershipData = store.AICStore.otherAicMemberData[userId]

            store.PokerTables.openTables?.forEach?.((table: PokerTableType) => {
              const seatId: number = table?.c?.gameState?.userSeats?.find((seat) => seat.userId === userId)?.seatId
              const membershipData: IAICMemberData = {
                aicActiveMember: aicActiveMember ?? aicMembershipData?.aicActiveMember ?? false,
                membershipExpiryDate: aicExpiryDate ?? aicMembershipData?.membershipExpiryDate ?? '',
                isPowerActive: powerUpActive ?? aicMembershipData?.isPowerActive ?? false,
                powerUpEndTime: powerUpExpiryTime ?? aicMembershipData?.powerUpEndTime ?? '',
                showPowerUpAnimation: true,
                isOpponent: seatId !== table?.c?.gameState?.userSeatId
              }
              table?.c?.fireAnimationEvent('table-update-latest-aic-status', { seatId, userId, data: membershipData })
            })

            store.AICStore.updateOtherAicMemberData(eventData.data)
          })

          if (missionsEnabled) {
            PubSubService.sendEvent(EVENT_CONSTANTS.JOIN_TABLE_MISSION)
            PubSubService.sendEvent(EVENT_CONSTANTS.ALL_USER_MISSION_INFO)
          }

          if (store.PokerTables.isOFCTableOpen) {
            PubSubService.sendEvent(EVENT_CONSTANTS.JOIN_TABLE_OFC)
          }
        }
      })()
    } else {
      PubSubService.unsubscribeAllChannels()
    }
  }, [store.PokerTables?.openTables.length, store.PokerTables.isReady])

  useEffect(() => {
    ErrorHandler.addBreadcrumb('PokerTableMain::MOUNT')
    return (): void => {
      ErrorHandler.addBreadcrumb('PokerTableMain::UNMOUNT')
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
    }, [hideHandHistoryModal])
  )

  useFocusEffect(
    useCallback(() => {
      ErrorHandler.addBreadcrumb('PokerTableMain::FOCUS')
      store.PokerTables.setFocused(true)

      return (): void => {
        ErrorHandler.addBreadcrumb('PokerTableMain::BLUR')
        store.PokerTables.setFocused(false)
      }
    }, [])
  )

  useFocusEffect(
    useCallback(() => {
      const table = store.PokerTables.activeTable as PokerTableType
      const gameState = table?.c?.gameState

      const hardwareBackAction = (): null | boolean | undefined => {
        if (Device.isFree) {
          table?.c?.fireAnimationEvent('table-open-close-tutorial-modal', {})
        } else if (gameState?.isFreeRollTourney) {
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
          table?.c?.fireAnimationEvent('table-open-close-tutorial-modal', {})
        } else {
          navigation.navigate('HomeCashGames', { gameListType: GAME_LIST_TYPE.CASH_GAME, from: 'PokerTable' })
        }
        return true
      }

      const backHandler = BackHandler.addEventListener('hardwareBackPress', hardwareBackAction)

      return (): void => {
        backHandler.remove()
      }
    }, [navigation, store.PokerTables.activeTable, store.PokerTables.isTutorialActive])
  )

  useFocusEffect(
    useCallback(() => {
      if (!store.PokerTables.isReady) {
        ErrorHandler.addBreadcrumb('PokerTableMain::BLOCK')
        if (store.PokerTables.isReplacingTable) {
          showScreenBlocker('Shifting to a new table...')
        } else if (store.PokerTables.isCannotConnect) {
          showScreenBlocker('Cannot connect...')
        } else if (store.PokerTables.isReconnecting || !store.PokerTables.isInitialized) {
          // TODO [Bhavya] - Confirm if event need to be sent for ping disconnect
          trackEventCleverTapWithJustExtraParams(TRACK_EVENTS.TABLE_DISCONNECTED, store.AuthStore, {
            tables: JSON.stringify(
              store.PokerTables.openTables
                .filter((table: PokerTableType) => table.isReconnecting)
                .map((table: PokerTableType) => ({ roomId: table.roomId, lobbyId: table.lobbyId, serverAddress: table.serverAddress }))
            ),
            userName: parseString(store.AuthStore?.userNickname),
            userId: parseString(store.AuthStore?.userId)
          })
        } else if (!store.PokerTables.isJoinSimilarInProgress) {
          showScreenBlocker('Initializing...')
        } else if (store.PokerTables.isJoiningSimilarTable) {
          showScreenBlocker('Joining a table...')
        }
      } else if (store.PokerTables.blocksReady || !store.PokerTables.openTables.length) {
        ErrorHandler.addBreadcrumb('PokerTableMain::UNBLOCK')
        Environment.ngeMainLobbyConnector?.setReconnectedAfterJoiningTable(false)
        hideScreenBlocker()
      }
    }, [
      store.PokerTables.isReady,
      store.PokerTables.isReconnecting,
      store.PokerTables.isCannotConnect,
      store.PokerTables.blocksReady,
      store.PokerTables.isReplacingTable,
      store.PokerTables.openTables.length,
      store.PokerTables.isJoiningSimilarTable,
      store.PokerTables.isInitialized
    ])
  )

  useEffect(() => {
    const activeTable = store.PokerTables.activeTable

    if (store.PokerTables.isTutorialActive && activeTable?.showingBlocker) {
      showScreenBlocker('Initializing...')
    } else if (store.PokerTables.isTutorialActive && !activeTable?.showingBlocker) {
      hideScreenBlocker()
    }
  }, [store.PokerTables.activeTable?.showingBlocker])

  const renderTable = useRef(({ item }) => {
    const tableIndex = store.PokerTables.openTables.findIndex((openTable: PokerTableType) => openTable.id === item.id)
    if (item.lobbyId === LOBBY_ID.OPEN_FACE) {
      return (
        <PokerTableViewOFC
          key={item.id}
          tableIndex={tableIndex}
          sharedComponents={sharedComponents.componentsRef}
          hideAllModals={sharedComponents.hideAllModals}
        />
      )
    }
    return (
      <PokerTableView
        key={item.id}
        roomId={item.roomId}
        sharedComponents={sharedComponents.componentsRef}
        handleJoinSimilarTable={handleJoinSimilarTable}
        hideAllModals={sharedComponents.hideAllModals}
      />
    )
  }).current

  const TabsComponent = useMemo(
    () => (
      <TableTabs
        ref={sharedComponents.componentsRef.tableTabs}
        onJoinSimilarPress={handleJoinSimilarTable}
        handleOpenTable={handleOpenTable}
      />
    ),
    []
  )

  const tables = useMemo(() => {
    if (store.PokerTables.openTables.length) {
      if (isTutorial) {
        return (
          <PokerTableViewTutorial
            key={store.PokerTables.openTables[0].id}
            roomId={store.PokerTables.openTables[0].id}
            sharedComponents={sharedComponents.componentsRef}
          />
        )
      }
      return (
        <CustomTabView
          ref={tableTabViewRef}
          tabsData={store.PokerTables.openTables}
          renderScreen={renderTable}
          isCircular={true}
          tabsType={
            Device.isRelease ? (Device.isIOS ? TABS_TYPE.REANIMATED_GESTURE : TABS_TYPE.REANIMATED) : store.DebuggerStore.selectedTabsType
          }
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

      {!isTutorial
        ? (
          <>
            <CustomTouchableOpacity testID={'game-table-menu-icon'} style={styles.TableTopMenuButtonMenu} onPress={handleOpenMenu}>
              {displayFestivities && <FestivalIcon />}
              <AicPowerUpRocket />
              <CustomImage source={getImage('game_table_menu_icon')} style={styles.StatsMenuIcon} />
            </CustomTouchableOpacity>

            {store.PokerTables.openTables.length
              ? (
                <CustomTouchableOpacity testID={'game-table-stats-icon'} style={styles.TableTopMenuButtonStat} onPress={handleOpenStat}>
                  {displayFestivities && <FestivalIcon />}
                  <CustomImage source={getImage('game_table_stats_icon')} style={styles.StatsMenuIcon} />
                  {displayNewDot ? <View style={styles.RedDot} /> : null}
                </CustomTouchableOpacity>
              )
              : null}
          </>
        )
        : null}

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
      <PortalHost name={'PokerTableMain'} />
      <PortalHost name={'FantasyScreenOFC'} />
    </View>
  )
})

PokerTableMain.displayName = 'PokerTableMain'
