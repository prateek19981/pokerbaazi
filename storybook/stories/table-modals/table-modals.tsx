import React, { FunctionComponent as Component, useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './table-modals.styles'
import { Button } from 'react-native-elements'
import { useStores } from '@models'
import {
  PokerModalAddon,
  PokerModalBounty,
  PokerModalBuyIn,
  PokerModalCommon,
  PokerModalGameTableStats, PokerModalHandHistory,
  PokerModalMiniTourneyComponent,
  PokerModalPlayerDetails,
  PokerModalPlayerAction,
  PokerModalPlayerAdvanceAction,
  PokerModalPlayerRaiseAction,
  PokerModalRebuy,
  PokerModalSettings,
  PokerModalTheme,
  PokerModalTopup,
  PokerModalTourney,
  PokerModalTourneyBreak,
  PokerGameTableChat
} from '@screens'
import { Story } from '../../views'
import { LobbyReconnectingLoader } from '@components'

interface TableModalsProps {
  visible: boolean
  toggleModal: () => void
}

export const TableModals: Component<TableModalsProps> = observer(props => {
  const store = useStores()
  const lobbyReconnectingLoaderRef = useRef(null)
  const authDetails = store.AuthDetails
  const pokerTable = store.PokerTables.openTables.length && store.PokerTables.openTables[0]
  const { roomId, isInitialized, isConnected, isDomReady } = pokerTable || {}

  useEffect(() => {
    lobbyReconnectingLoaderRef.current.setAnimationDuration(store.PokerTables.hasOpenTables && !store.PokerTables.areAllTablesReady ? 0 : 200)
  }, [store.PokerTables.hasOpenTables, store.PokerTables.areAllTablesReady])

  useEffect(() => {
    const blockerVisible = store.isAppReady && !store.PokerTables.areAllTablesReady
    blockerVisible ? lobbyReconnectingLoaderRef.current.show() : lobbyReconnectingLoaderRef.current.hide()
  }, [store.isAppReady, store.PokerTables.areAllTablesReady])

  const [showBreakPopup, setBreakPopup] = useState(false)
  const [showAddonPopup, setAddonPopup] = useState(false)
  const [showBlindPopup, setBlindPopup] = useState(false)
  const [showItmPopup, setItmPopup] = useState(false)
  const [showBountyPopup, setBountyPopup] = useState(false)
  const [showDoubleRebuyPopup, setDoubleRebuyPopup] = useState(false)
  const [showCommonPopup, setCommonPopup] = useState(false)
  const [showMiniLobbyPopup, setMiniLobbyPopup] = useState(false)
  const [spectatorModalsDisabled, setSpectatorModalsDisabled] = useState<boolean>(false)
  const [showPlayerMainAction, setPlayerMainAction] = useState<boolean>(false)
  const [showPlayerRaiseAction, setPlayerRaiseAction] = useState<boolean>(false)

  const currentGroupIndex = useRef(0)
  const unsubscribeTableGroupData = useRef(null)
  const unsubscribeTableListData = useRef(null)
  const userActionMain = useRef(null)
  const userActionRaise = useRef(null)
  const userActionAdvance = useRef(null)
  const userActionVisible = useRef(false)
  const userAdvanceActionVisible = useRef(false)

  useEffect(() => {
    (async () => {
      if (unsubscribeTableGroupData.current && !store.HomeCashGamesGroups.isLoading) {
        unsubscribeTableGroupData.current()
        const group = store.HomeCashGamesGroups.filteredList[currentGroupIndex.current]
        unsubscribeTableListData.current = await store.HomeCashGamesTables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
      }
    })()

  }, [store.HomeCashGamesGroups.isLoading])

  useEffect(() => {
    (async () => {
      if (unsubscribeTableListData.current && !store.HomeCashGamesTables.isLoading) {
        unsubscribeTableListData.current()
        const tableDetails = store.HomeCashGamesTables.filteredList.find(table => table.currentPlayersCount && (table.maxPlayersCount > table.currentPlayersCount))
        if (tableDetails) {
          await store.PokerTables.openTable({
            ...tableDetails,
            gameId: tableDetails.gameType,
          })
          await store.PokerTables.activeTable.initialize()
        } else {
          currentGroupIndex.current++
          const group = store.HomeCashGamesGroups.filteredList[currentGroupIndex.current]
          unsubscribeTableListData.current = await store.HomeCashGamesTables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
        }
      }
    })()
  }, [store.HomeCashGamesTables.isLoading])

  useEffect(() => {
    if (authDetails.isLoggedIn) {
      (async () => {
        if (pokerTable) {
          pokerTable.initialize()
        } else {
          unsubscribeTableGroupData.current = await store.HomeCashGamesGroups.subscribe()
        }
      })()
    }
  }, [authDetails])

  useEffect(() => {
    return async () => {
      store.PokerTables.removeGameTables(true)
    }
  }, [])

  useEffect(() => {
    if (isInitialized && isConnected && !isDomReady) {
      store.PokerTables.setActiveTable(pokerTable)
      pokerTable.setDomReady(true)
    }

  }, [isInitialized, isConnected, isDomReady])

  const logoutHandler = async () => {
    if (authDetails.isLoggedIn) {
      await authDetails.logout()
    }
  }

  const toggleTourneyBreakModal = () => {
    setBreakPopup(true)
  }

  const toggleTourneyBlindModal = () => {
    setBlindPopup(true)
  }

  const toggleTourneyItmModal = () => {
    setItmPopup(true)
  }

  const toggleTourneyBountyModal = () => {
    setBountyPopup(true)
  }

  const triggerOpponentModal = () => {
    const seatInfo: any = Object.values(pokerTable.seatInfoDataList)[0]
    if (seatInfo) {
      store.PokerModals.setShowOpponentModal({
        tableId: pokerTable.roomId + '',
        seatId: seatInfo.seatId,
        isOpponent: true,
        isVisible: true,
        playerInfo: seatInfo,
      })
    } else {
      console.warn("Oops!!! Empty Table!")
    }
  }

  const triggerSelfModal = () => {
    const seatInfo: any = Object.values(pokerTable.seatInfoDataList)[0]
    if (seatInfo) {
      store.PokerModals.setShowOpponentModal({
        tableId: pokerTable.roomId + '',
        seatId: seatInfo.seatId,
        isOpponent: false,
        isVisible: true,
        playerInfo: seatInfo,
      })
    } else {
      console.warn("Oops!!! Empty table!")
    }
  }

  const triggerTopupModal = () => {
    store.PokerModals.setShowTopup(true)
  }

  const triggerBuyInModal = () => {
    const numberOfSeats = (pokerTable.roomSpecs && pokerTable.roomSpecs.numberOfSeats) || 0
    for (let seatId = 0; seatId < numberOfSeats; seatId++) {
      if (!pokerTable.seatInfoDataList[seatId]) {
        store.PokerModals.setShowBuyIn({
          tableId: pokerTable.roomId,
          isVisible: true,
          seatId
        })
        return
      }
    }
    console.warn("No empty seat available!!")
  }

  const triggerAddonModal = () => {
    setAddonPopup(true)
  }

  const triggerDoubleRebuyModal = () => {
    setDoubleRebuyPopup(true)
  }

  const triggerThemeModal = () => {
    store.PokerModals.setShowThemeSettings(true)
  }

  const triggerCommonPopup = () => {
    store.PokerModals.setCommonModal(roomId)
  }
  const hideCommonPopup = useCallback(() => {
    store.PokerModals.hideCommonModal(roomId)
  }, [roomId])

  const triggerMiniLobbyModal = () => {
    setMiniLobbyPopup(true)
  }

  const triggerSettingsModal = () => {
    store.PokerModals.setShowTableSettings(true)
  }

  const triggerChatModal = () => {
    store.PokerModals.setShowChatDrawer(true)
  }
  const triggerGameStatsModal = () => {
    store.PokerModals.setShowGameStats({
      tableId: roomId,
      isVisible: true,
    })
  }

  const triggerHandHistoryModal = () => {
    store.PokerModals.setShowHandHistory(true)
  }

  const showMainActions = useRef(() => {
    userActionRaise.current.hide()
    userActionMain.current.setData(150, false, true, true)
    userActionMain.current.show()
  }).current

  const showRaiseActions = useRef(() => {
    userActionMain.current.hide()
    userActionRaise.current.setData(20, 100)
    userActionRaise.current.show()
  }).current

  const hideUserActions = useRef(() => {
    userActionMain.current.hide()
    userActionRaise.current.hide()
    userActionVisible.current = false
  }).current

  const togglePlayerActionModal = useRef(() => {
    if (!userActionVisible.current) {
      showMainActions()
      userActionVisible.current = true
    } else {
      hideUserActions()
      userActionVisible.current = false
    }
  }).current

  const togglePlayerAdvanceActionModal = useRef(() => {
    if (!userAdvanceActionVisible.current) {
      userActionAdvance.current.setData(1250, false, true, true)
      userActionAdvance.current.show()
      userAdvanceActionVisible.current = true
    } else {
      userActionAdvance.current.hide()
      userAdvanceActionVisible.current = false
    }
  }).current

  const toggleReconnectModal = (show) => {
    pokerTable.setConnected(!show)
  }

  const commonModalData = useRef({
    buttons: [
      { label: 'Top-up', handler: hideCommonPopup },
      { label: 'Buy chips', handler: hideCommonPopup },
      { label: 'Leave seat', handler: hideCommonPopup },
    ],
    description: 'You need to add more chips to the table in order to continue.',
    header: 'Rebuy',
  })

  const hideBreakModal = useRef(() => setBreakPopup(false)).current

  const rendeModals = () => {
    return (
      <View style={styles.ModalsContainer} pointerEvents={'box-none'}>
        <PokerModalHandHistory/>
        <PokerModalPlayerDetails/>
        <PokerModalTopup/>
        <PokerModalBuyIn/>
        <PokerModalAddon visible={showAddonPopup} onCloseModal={() => setAddonPopup(false)}/>
        <PokerModalRebuy routeKey="Double Re-buy" visible={showDoubleRebuyPopup} onCloseModal={() => setDoubleRebuyPopup(false)}/>
        <PokerModalTourneyBreak
          addOnBreak={false}
          visible={showBreakPopup}
          onCloseModal={hideBreakModal}
        />
        <PokerModalTourney
          titleKey="Blind"
          blindStructure="Money"
          visible={showBlindPopup}
          onCloseModal={() => setBlindPopup(false)}
          tableId={roomId}
        />
        <PokerModalTourney
          titleKey="ITM"
          descriptiveText="LessThanEqualThree"
          visible={showItmPopup}
          onCloseModal={() => setItmPopup(false)}
          tableId={roomId}
        />
        <PokerModalBounty
          titleKey="Bounty"
          // titleKey="Winner"
          tourneyBounty={true}
          visible={showBountyPopup}
          place={3}
          onCloseModal={() => setBountyPopup(false)}
        />
        <PokerModalTheme />
        <PokerModalCommon showCommonPopup={commonModalData} onCloseModal={hideCommonPopup} table={pokerTable}/>
        <PokerModalMiniTourneyComponent visible={showMiniLobbyPopup} onCloseModal={() => setMiniLobbyPopup(false)}/>
        <PokerModalSettings/>
        <PokerGameTableChat/>
        <PokerModalGameTableStats/>
        <PokerModalPlayerAction ref={userActionMain} onRaisePress={showRaiseActions} table={pokerTable} />
        <PokerModalPlayerRaiseAction ref={userActionRaise} onCloseModal={showMainActions} table={pokerTable} />
        <PokerModalPlayerAdvanceAction ref={userActionAdvance} onCloseModal={togglePlayerAdvanceActionModal} table={pokerTable} />
        <LobbyReconnectingLoader ref={lobbyReconnectingLoaderRef} onPress ={() => toggleReconnectModal(false)}/>
      </View>
    )
  }
  return isInitialized ? (
    <Story renderNonScrollableChildren={rendeModals}>
      <View style={styles.Table}>
        <View style={styles.MarkupContainer}>
          <Button title="Opponent" containerStyle={styles.MarkupButton} onPress={triggerOpponentModal}/>
          <Button title="Self" containerStyle={styles.MarkupButton} onPress={triggerSelfModal}/>
          <Button title="Topup" containerStyle={styles.MarkupButton} onPress={triggerTopupModal} />
          <Button title="Buy-in" containerStyle={styles.MarkupButton} onPress={triggerBuyInModal} disabled={pokerTable.isSeated}/>
          <Button title="Addon" containerStyle={styles.MarkupButton} onPress={triggerAddonModal} disabled={spectatorModalsDisabled}/>
          <Button title="Double Rebuy" containerStyle={styles.MarkupButton} onPress={triggerDoubleRebuyModal} disabled={spectatorModalsDisabled}/>
          <Button title="Break" containerStyle={styles.MarkupButton} onPress={toggleTourneyBreakModal}/>
          <Button title="Blind" containerStyle={styles.MarkupButton} onPress={toggleTourneyBlindModal}/>
          <Button title="ITM" containerStyle={styles.MarkupButton} onPress={toggleTourneyItmModal}/>
          <Button title="Bounty" containerStyle={styles.MarkupButton} onPress={toggleTourneyBountyModal}/>
          <Button title="Theme" containerStyle={styles.MarkupButton} onPress={triggerThemeModal}/>
          <Button title="Common Popup" containerStyle={styles.MarkupButton} onPress={triggerCommonPopup}/>
          {/* <Button title="Mini Lobby" containerStyle={styles.MarkupButton} onPress={triggerMiniLobbyModal}/> */}
          <Button title="Settings" containerStyle={styles.MarkupButton} onPress={triggerSettingsModal}/>
          <Button title="Player Actions" containerStyle={styles.MarkupButton} onPress={togglePlayerActionModal}/>
          <Button title="Advance Actions" containerStyle={styles.MarkupButton} onPress={togglePlayerAdvanceActionModal}/>
          <Button title="Reconnect" containerStyle={styles.MarkupButton} onPress={toggleReconnectModal}/>
          <Button title="Game Stats" containerStyle={styles.MarkupButton} onPress={triggerGameStatsModal}/>
          <Button title="Chat" containerStyle={styles.MarkupButton} onPress={triggerChatModal}/>

          <Button title="Hand History" containerStyle={styles.MarkupButton} onPress={triggerHandHistoryModal}/>
        </View>
        <View style={styles.JoinTableContainer}>
          <Button
            containerStyle={styles.LogoutButtonContainer}
            title="Logout"
            buttonStyle={styles.LogoutButton}
            onPress={logoutHandler}
          />
        </View>
      </View>
    </Story>
  ) : (
    <View style={styles.ActivityIndicatorContainer}>
      <ActivityIndicator size="large"/>
    </View>
  )
})
