import React, { FunctionComponent as Component, memo, useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './table-modals.styles'
import { Button } from 'react-native-elements'
import { useStores } from '@models'
import {
  PokerModalAddon,
  PokerModalBounty,
  PokerModalCommon,
  PokerModalGameTableStats,
  PokerModalMiniTourney,
  PokerModalOpponent,
  PokerModalPlayerAction,
  PokerModalPlayerRaiseAction,
  PokerModalRebuy,
  PokerModalSettings,
  PokerModalTheme,
  PokerModalTopup,
  PokerModalTourneyBreak,
  PokerModalBuyIn,
  // TableModalTourney
} from '@screens'
import { Story } from '../../views'
import { LobbyReconnectingLoader } from '@components'

interface TableModalsProps {
  visible: boolean
  toggleModal: () => void
}

export const TableModals: Component<TableModalsProps> = observer(props => {
  const [showOpponentPopup, setOpponentPopup] = useState(false)
  const [showSelfPopup, setSelfPopup] = useState(false)
  const [showTopupPopup, setTopupPopup] = useState(false)
  const [showRebuyPopup, setRebuyPopup] = useState(false)
  const [showBreakPopup, setBreakPopup] = useState(false)
  const [showAddonPopup, setAddonPopup] = useState(false)
  const [showBlindPopup, setBlindPopup] = useState(false)
  const [showItmPopup, setItmPopup] = useState(false)
  const [showBountyPopup, setBountyPopup] = useState(false)
  const [showDoubleRebuyPopup, setDoubleRebuyPopup] = useState(false)
  const [showThemePopup, setThemePopup] = useState(false)
  const [showCommonPopup, setCommonPopup] = useState(false)
  const [showMiniLobbyPopup, setMiniLobbyPopup] = useState(false)
  const [showTableSettingsPopup, setTableSettingsPopup] = useState(false)
  const [showGameStats, setGameStats] = useState(false)
  const [spectatorModalsDisabled, setSpectatorModalsDisabled] = useState<boolean>(false)
  const [playerButtonDisabled, setPlayerButtonDisabled] = useState<boolean>(false)
  const [tableLoaded, setTableLoaded] = useState<boolean>(false)
  const [statsDisabled, setStatsDisabled] = useState<boolean>(true)
  const [showPlayerMainAction, setPlayerMainAction] = useState<boolean>(false)
  const [showPlayerRaiseAction, setPlayerRaiseAction] = useState<boolean>(false)
  const [showReconnectModal, setReconnectModal] = useState<boolean>(false)

  const store = useStores()
  const authDetails = store.AuthDetails
  const pokerTable = store.PokerTableMain.getTable(0)
  const { roomId, isInitialized } = pokerTable || {}

  const toggleGameStats = useRef(value => setGameStats(value)).current

  const opponentIcon = () => {
    if (pokerTable && pokerTable.seatInfoDataList.length) {
      return 'avatar-' + (pokerTable.seatInfoDataList[0].avatarId % 8)
    } else return 'avatar-0'
  }

  const unsubscribeTableGroupData = useRef(null)
  const unsubscribeTableListData = useRef(null)

  useEffect(() => {
    // console.log(0, unsubscribeTableGroupData)
    (async () => {
      if (unsubscribeTableGroupData.current && !store.HomeCashGamesGroups.isLoading) {
        unsubscribeTableGroupData.current()
        const group = store.HomeCashGamesGroups.filteredList[0]
        unsubscribeTableListData.current = await store.HomeCashGamesTables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
        //     console.log(1, store.HomeCashGamesGroups.filteredList[0])

      }
    })()

  }, [store.HomeCashGamesGroups.isLoading])

  useEffect(() => {
    (async () => {
      if (unsubscribeTableListData.current && !store.HomeCashGamesTables.isLoading) {
        unsubscribeTableListData.current()
        const tableDetails = store.HomeCashGamesTables.filteredList.find(table => table.currentPlayersCount && (table.maxPlayersCount > table.currentPlayersCount))
        store.PokerTableMain.addNewTable()
        const pokerTable = store.PokerTableMain.getTable(0)
        pokerTable.setInitialData(tableDetails.roomId, tableDetails.tournamentId, tableDetails.serverId, tableDetails.lobbyId, tableDetails.gameType)
        await pokerTable.initialize()
      }
    })()
  }, [store.HomeCashGamesTables.isLoading])

  useEffect(() => {
    if (authDetails.isLoggedIn) {
      (async () => {
        unsubscribeTableGroupData.current = await store.HomeCashGamesGroups.subscribe()
      })()
    }
  }, [pokerTable, store, authDetails])

  useEffect(() => {
    return async () => {
      store.PokerTableMain.removeGameTables()
    }
  }, [])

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
    const seatInfo: any = pokerTable.seatInfoDataList[pokerTable.seatId]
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
    const numberOfSeats = pokerTable.roomSpecs ? pokerTable.roomSpecs.numberOfSeats : 0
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
    setThemePopup(true)
  }

  const triggerCommonPopup = () => {
    setCommonPopup(true)
  }

  const triggerMiniLobbyModal = () => {
    setMiniLobbyPopup(true)
  }

  const triggerSettingsModal = () => {
    setTableSettingsPopup(true)
  }

  const triggerGameStatsModal = () => {
    setGameStats(true)
  }

  const togglePlayerActionModal = () => {
    setPlayerMainAction(!showPlayerMainAction)
  }
  const toggleReconnectModal = () => {
    setReconnectModal(true)
  }

  const rendeModals = () => {
    return (
      <View style={styles.ModalsContainer} pointerEvents={'box-none'}>
        <PokerModalOpponent/>
        <PokerModalTopup/>
        <PokerModalBuyIn/>
        <PokerModalAddon visible={showAddonPopup} onCloseModal={() => setAddonPopup(false)} tableId={roomId}/>
        <PokerModalRebuy
          index={0}
          routeKey="Double Re-buy"
          visible={showDoubleRebuyPopup}
          onCloseModal={() => setDoubleRebuyPopup(false)}
        />
        <PokerModalTourneyBreak
          addOnBreak={false}
          visible={showBreakPopup}
          onCloseModal={() => setBreakPopup(false)}
          tableId={roomId}
        />
        {/* <TableModalTourney */}
        {/*  titleKey="Blind" */}
        {/*  blindStructure="Money" */}
        {/*  visible={showBlindPopup} */}
        {/*  onCloseModal={() => setBlindPopup(false)} */}
        {/*  tableId={roomId} */}
        {/* /> */}
        {/* <TableModalTourney */}
        {/*  titleKey="ITM" */}
        {/*  descriptiveText="LessThanEqualThree" */}
        {/*  visible={showItmPopup} */}
        {/*  onCloseModal={() => setItmPopup(false)} */}
        {/*  tableId={roomId} */}
        {/* /> */}
        {/* <TableModalBounty */}
        {/*  titleKey="Bounty" */}
        {/*  // titleKey="Winner" */}
        {/*  tourneyBounty={true} */}
        {/*  visible={showBountyPopup} */}
        {/*  place={3} */}
        {/*  onCloseModal={() => setBountyPopup(false)} */}
        {/*  tableId={roomId} */}
        {/* /> */}

        <PokerModalTheme />

        {/* <PokerModalCommon */}
        {/*  onCloseModal={() => setCommonPopup(false)} */}
        {/*  visible={showCommonPopup} */}
        {/*  showCommonPopup={{ */}
        {/*    // buttons: [ */}
        {/*    //   { */}
        {/*    //     label: 'Okay', */}
        {/*    //     handler: () => setCommonPopup(false), */}
        {/*    //   }, */}
        {/*    //   { */}
        {/*    //     label: 'Cancel', */}
        {/*    //     handler: () => setCommonPopup(false), */}
        {/*    //   }, */}
        {/*    //   { */}
        {/*    //     label: 'Done', */}
        {/*    //     handler: () => setCommonPopup(false), */}
        {/*    //   }, */}
        {/*    // ], */}
        {/*    header: */}
        {/*        'This is the body of the popup alert. This can stretch to 2 lines. Let’s make sure the content doesn’t go abov 3 lines maximum. Adding some extra text to accommodate 4 lines in this content.', */}
        {/*    description: */}
        {/*        'This is the body of the popup alert. This can stretch to 2 lines. Let’s make sure the content doesn’t go abov 3 lines maximum. Adding some extra text to accommodate 4 lines in this content.', */}
        {/*  }} */}
        {/* /> */}
        <PokerModalMiniTourney visible={showMiniLobbyPopup} onCloseModal={() => setMiniLobbyPopup(false)}/>
        <PokerModalSettings/>
        <PokerModalGameTableStats/>
        {/* <PokerModalPlayerAction */}
        {/*  tableIndex={2} */}
        {/*  key={'PokerModalPlayerAction'} */}
        {/*  onRaisePress={() => { */}
        {/*    setPlayerRaiseAction(true) */}
        {/*    setPlayerMainAction(false) */}
        {/*  }} */}
        {/* /> */}
        {/* <PokerModalPlayerRaiseAction */}
        {/*  tableIndex={2} */}
        {/*  onCloseModal={() => { */}
        {/*    setPlayerRaiseAction(false) */}
        {/*    setPlayerMainAction(true) */}
        {/*  }} */}
        {/* /> */}
        <LobbyReconnectingLoader/>
      </View>
    )
  }
  return isInitialized ? (
    <Story renderNonScrollableChildren={rendeModals}>
      <View style={styles.Table}>
        <View style={styles.MarkupContainer}>
          <Button title="Opponent" containerStyle={styles.MarkupButton} onPress={triggerOpponentModal}/>
          <Button title="Self" containerStyle={styles.MarkupButton} onPress={triggerSelfModal} disabled={!pokerTable.isSeated}/>
          <Button title="Topup" containerStyle={styles.MarkupButton} onPress={triggerTopupModal} disabled={!pokerTable.isSeated}/>
          <Button title="Buy-in" containerStyle={styles.MarkupButton} onPress={triggerBuyInModal} disabled={pokerTable.isSeated}/>
          <Button title="Addon" containerStyle={styles.MarkupButton} onPress={triggerAddonModal} disabled={spectatorModalsDisabled}/>
          <Button title="Double Rebuy" containerStyle={styles.MarkupButton} onPress={triggerDoubleRebuyModal} disabled={spectatorModalsDisabled}/>
          <Button title="Break" containerStyle={styles.MarkupButton} onPress={toggleTourneyBreakModal}/>
          <Button title="Blind" containerStyle={styles.MarkupButton} onPress={toggleTourneyBlindModal}/>
          <Button title="ITM" containerStyle={styles.MarkupButton} onPress={toggleTourneyItmModal}/>
          <Button title="Bounty" containerStyle={styles.MarkupButton} onPress={toggleTourneyBountyModal}/>
          <Button title="Theme" containerStyle={styles.MarkupButton} onPress={triggerThemeModal}/>
          <Button title="Common Popup" containerStyle={styles.MarkupButton} onPress={triggerCommonPopup}/>
          <Button title="Mini Lobby" containerStyle={styles.MarkupButton} onPress={triggerMiniLobbyModal}/>
          <Button title="Settings" containerStyle={styles.MarkupButton} onPress={triggerSettingsModal}/>
          <Button title="Player Actions" containerStyle={styles.MarkupButton} onPress={togglePlayerActionModal} disabled={!pokerTable.isSeated}/>
          <Button title="Reconnect" containerStyle={styles.MarkupButton} onPress={toggleReconnectModal}/>
          <Button title="Game Stats" containerStyle={styles.MarkupButton} onPress={triggerGameStatsModal}/>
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
