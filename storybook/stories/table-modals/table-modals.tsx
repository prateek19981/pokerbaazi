import React, { FunctionComponent as Component, memo, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { observer } from 'mobx-react-lite'
import { styles } from './table-modals.styles'
import { hash } from '@utils'
import { Button } from 'react-native-elements'
import { useStores } from '@models'
import {
  TableModalAddon,
  TableModalCommon,
  TableModalGameTableStats,
  TableModalMiniTourney,
  TableModalOpponent,
  TableModalPlayerAction,
  TableModalPlayerRaiseAction,
  TableModalRebuy,
  TableModalSettings,
  TableModalTheme,
  TableModalTopup,
  TableModalTourney,
  TableModalTourneyBreak,
  TableModalTourneyRebuy,
  TableModalBounty,
} from '@screens'
import { Story, UseCase } from '../../views'
import { InternetError, InternetSlow, LobbyReconnectingLoader } from '@components'
import { InternetConnection } from '../internet-connection/internet-connection.story'
import { colors } from '@theme'

interface TableModalsProps {
  visible: boolean
  toggleModal: () => void
}

export const TableModals: Component<TableModalsProps> = memo(
  observer(props => {
    const [showOpponentPopup, setOpponentPopup] = useState(false)
    const [showSelfPopup, setSelfPopup] = useState(false)
    const [showModalLayer, setModalLayer] = useState(false)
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
    const [tableId, setTableId] = useState<string>('')
    const [spectatorModalsDisabled, setSpectatorModalsDisabled] = useState<boolean>(false)
    const [playerButtonDisabled, setPlayerButtonDisabled] = useState<boolean>(false)
    const [tableLoaded, setTableLoaded] = useState<boolean>(false)
    const [statsDisabled, setStatsDisabled] = useState<boolean>(true)
    const [showPlayerMainAction, setPlayerMainAction] = useState<boolean>(false)
    const [showPlayerRaiseAction, setPlayerRaiseAction] = useState<boolean>(false)
    const [showReconnectModal, setReconnectModal] = useState<boolean>(false)

    const store = useStores()
    const gameTable = tableId && store.GameTables.get(tableId)

    const toggleGameStats = useRef(value => {
      setGameStats(value)
    }).current

    const opponentIcon = () => {
      if (gameTable && gameTable.seatInfoDataList.length) {
        return 'avatar-' + (gameTable.seatInfoDataList[0].avatarId % 8)
      } else return 'avatar-0'
    }

    function getTable(table) {
      // let found
      for (let k = 0; k < table.length; k++) {
        const ele = table[k]
        if (ele.currentPlayersCount > 2) return ele
      }
      //         if (ele.maxPlayersCount > ele.currentPlayersCount) {
      //     const tableConnectionId = await store.createGameTableConnection(
      //       ele.roomId,
      //       ele.tournamentId,
      //       +ele.serverId,
      //       ele.gameType,
      //     )
      //     const gameTable = store.GameTables.get(tableConnectionId.toString())
      //     for (let i = 0; i < ele.maxPlayersCount; i++) {
      //       found = true
      //       for (let j = 0; j < gameTable.seatInfoDataList.length; j++) {
      //         if (i === gameTable.seatInfoDataList[j].seatId) {
      //           found = false
      //           break
      //         }
      //       }
      //       if (found) {
      //         store.removeGameTableConnection(
      //           hash(`table-${ele.roomId}-${ele.tournamentId}-${Number(ele.serverId)}-${ele.gameType}`),
      //         )
      //         return { table: ele, seatIndex: i }
      //       }
      //     }
      //   }
      // }
    }

    let fetchTableGroup = useRef(null).current
    const joinPlayerHandler = async () => {
      try {
        fetchTableGroup = await store.CashGameStore.groups.subscribe()
        fetchTableGroup()
        if (!store.CashGameStore.groups.isLoading) {
          const group = store.CashGameStore.groups.filteredList[0]
          if (!store.CashGameStore.tables.isLoading) {
            await store.CashGameStore.tables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
            const table = store.CashGameStore.tables.filteredList
            const tableDetails: any = getTable(table)
            const tableConnectionId = await store.createGameTableConnection(
              tableDetails.roomId,
              tableDetails.tournamentId,
              +tableDetails.serverId,
              tableDetails.gameType,
            )
            const gameTable = store.GameTables.get(tableConnectionId.toString())
            setTableId(tableConnectionId.toString())
            setTableLoaded(true)
          }
        }
        //    if (!store.CashGameStore.tables.isLoading) {
        //     await store.CashGameStore.tables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
        //     const table = store.CashGameStore.tables.filteredList
        //     const tableDetails: any = await getTable(table)
        //     const tableConnectionId = await store.createGameTableConnection(
        //       tableDetails.table.roomId,
        //       tableDetails.table.tournamentId,
        //       +tableDetails.table.serverId,
        //       tableDetails.table.gameType,
        //     )
        //     const gameTable = store.GameTables.get(tableConnectionId.toString())
        //     await gameTable.reserveSeat(tableDetails.seatIndex, true)
        //
        //     if (gameTable.isReserved) {
        //       await gameTable.joinGame(tableDetails.seatIndex, gameTable.minBuyIn, false)
        //       if (gameTable.isSeated) {
        //         setTableId(tableConnectionId.toString())
        //         setSpectatorModalsDisabled(false)
        //         setPlayerButtonDisabled(true)
        //       }
        //     } else {
        //       const errorMsg = gameTable.reserveSeatActionMessage
        //       if (errorMsg === 'Seat already reserved') {
        //         setErrMsg(`${errorMsg}. Please join another seat. This seat is reserved`)
        //       } else {
        //         setErrMsg(
        //           `${errorMsg}. Use one of the following credentials: \n Username: YuriPoker/StasPoker \n Password: Test@1234`,
        //         )
        //       }
        //     }
        //   }
        // }

        // setStatsDisabled(false)
      } catch (error) {
        setTableLoaded(false)
        console.error('Error at joinPlayerHandler: ', error)
      }
    }
    useEffect(() => {
      if (store.isLoggedIn) {
        try {
          setTimeout(async () => {
            await joinPlayerHandler()
          }, 600)
        } catch (error) {
          console.error('Error at joinPlayerHandler: ', error)
        }
      }

      return async () => {
        if (tableId) {
          const gameTable = store.GameTables.get(tableId)
          // await gameTable.quit()
          store.removeGameTableConnection(
            hash(`table-${gameTable.roomId}-${gameTable.tournamentId}-${gameTable.serverId}-${gameTable.gameType}`),
          )
        }
      }
    }, [])

    const logoutHandler = async () => {
      if (store.isLoggedIn) {
        gameTable &&
          store.removeGameTableConnection(
            hash(`table-${gameTable.roomId}-${gameTable.tournamentId}-${gameTable.serverId}-${gameTable.gameType}`),
          )
        await store.logout()
      }
    }
    const toggleTourneyBreakModal = () => {
      setModalLayer(false)
      setBreakPopup(true)
    }

    const toggleTourneyBlindModal = () => {
      setModalLayer(false)
      setBlindPopup(true)
    }

    const toggleTourneyItmModal = () => {
      setModalLayer(false)
      setItmPopup(true)
    }

    const toggleTourneyBountyModal = () => {
      setModalLayer(false)
      setBountyPopup(true)
    }

    const triggerOpponentModal = () => {
      setModalLayer(false)
      setOpponentPopup(true)
    }

    const triggerSelfModal = () => {
      setModalLayer(false)
      setSelfPopup(true)
    }

    const triggerTopupModal = () => {
      setModalLayer(false)
      setTopupPopup(true)
    }

    const triggerBuyInModal = () => {
      setModalLayer(false)
      setRebuyPopup(true)
    }

    const triggerAddonModal = () => {
      setModalLayer(false)
      setAddonPopup(true)
    }

    const triggerDoubleRebuyModal = () => {
      setModalLayer(false)
      setDoubleRebuyPopup(true)
    }

    const triggerThemeModal = () => {
      setModalLayer(false)
      setThemePopup(true)
    }

    const triggerCommonPopup = () => {
      setModalLayer(false)
      setCommonPopup(true)
    }

    const triggerMiniLobbyModal = () => {
      setModalLayer(false)
      setMiniLobbyPopup(true)
    }

    const triggerSettingsModal = () => {
      setModalLayer(false)
      setTableSettingsPopup(true)
    }

    const triggerGameStatsModal = () => {
      setModalLayer(false)
      setGameStats(true)
    }

    const togglePlayerActionModal = () => {
      setPlayerMainAction(!showPlayerMainAction)
    }
    const toggleReconnectModal = () => {
      setReconnectModal(true)
    }

    // if (errMsg) {
    //   return (
    //     <Story>
    //       <UseCase>
    //         <Text style={styles.StoryDescription}>{errMsg}</Text>
    //         <Button
    //           containerStyle={styles.LogoutButtonContainer}
    //           title="Logout"
    //           buttonStyle={styles.LogoutButton}
    //           onPress={logoutHandler}
    //         />
    //       </UseCase>
    //     </Story>
    //   )
    // }
    const rendeModals = () => {
      return (
        <View
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: 0,
            right: 0,
          }}
          pointerEvents={'box-none'}
        >
          <TableModalOpponent
            routeName={'Tourney'}
            keyName={'opponent'}
            visible={showOpponentPopup}
            onCloseModal={() => setOpponentPopup(false)}
            tableId={tableId}
            userNickName={gameTable && gameTable.seatInfoDataList.length && gameTable.seatInfoDataList[0].userName}
            userLevelText={gameTable && gameTable.seatInfoDataList.length && gameTable.seatInfoDataList[0].level}
            userAvatarIcon={opponentIcon()}
            opponent={showOpponentPopup}
          />
          <TableModalOpponent
            routeName={'CashGame'}
            keyName={'self'}
            visible={showSelfPopup}
            onCloseModal={() => setSelfPopup(false)}
            tableId={tableId}
            userNickName={store.UserInfoStore.userNickname}
            userLevelText={store.UserInfoStore.userLevel}
            userAvatarIcon={store.UserInfoStore.avatarImage}
          />
          <TableModalTopup visible={showTopupPopup} onCloseModal={() => setTopupPopup(false)} tableId={tableId} />

          <TableModalTourneyRebuy
            visible={showRebuyPopup}
            onCloseModal={() => setRebuyPopup(false)}
            tableId={tableId}
          />
          <TableModalAddon visible={showAddonPopup} onCloseModal={() => setAddonPopup(false)} tableId={tableId} />
          <TableModalRebuy
            routeKey="Double Re-buy"
            visible={showDoubleRebuyPopup}
            onCloseModal={() => setDoubleRebuyPopup(false)}
            tableId={tableId}
          />
          <TableModalTourneyBreak
            addOnBreak={false}
            visible={showBreakPopup}
            onCloseModal={() => setBreakPopup(false)}
            tableId={tableId}
          />
          <TableModalTourney
            titleKey="Blind"
            blindStructure="Money"
            visible={showBlindPopup}
            onCloseModal={() => setBlindPopup(false)}
            tableId={tableId}
          />
          <TableModalTourney
            titleKey="ITM"
            descriptiveText="LessThanEqualThree"
            visible={showItmPopup}
            onCloseModal={() => setItmPopup(false)}
            tableId={tableId}
          />
          <TableModalBounty
            titleKey="Bounty"
            tourneyBounty={true}
            visible={showBountyPopup}
            place={3}
            onCloseModal={() => setBountyPopup(false)}
            tableId={tableId}
          />

          <TableModalTheme visible={showThemePopup} onCloseModal={() => setThemePopup(false)} />

          <TableModalCommon
            onCloseModal={() => setCommonPopup(false)}
            visible={showCommonPopup}
            showCommonPopup={{
              buttons: [
                {
                  label: 'Okay',
                  handler: () => setCommonPopup(false),
                },
                {
                  label: 'Cancel',
                  handler: () => setCommonPopup(false),
                },
                {
                  label: 'Done',
                  handler: () => setCommonPopup(false),
                },
              ],
              text:
                'This is the body of the popup alert. This can stretch to 2 lines. Let’s make sure the content doesn’t go abov 3 lines maximum. Adding some extra text to accommodate 4 lines in this content.',
            }}
          />
          <TableModalMiniTourney visible={showMiniLobbyPopup} onCloseModal={() => setMiniLobbyPopup(false)} />
          <TableModalSettings visible={showTableSettingsPopup} onCloseModal={() => setTableSettingsPopup(false)} />
          <TableModalGameTableStats
            visible={showGameStats}
            onCloseModal={() => setGameStats(false)}
            tableId={tableId}
          />
          <TableModalPlayerAction
            key={'TableModalPlayerAction'}
            visible={showPlayerMainAction}
            callAmount={250}
            check={false}
            fold={true}
            raised={true}
            tableId={tableId}
            duration={100}
            onRaisePress={() => {
              setPlayerRaiseAction(true)
              setPlayerMainAction(false)
            }}
            onCloseModal={() => setPlayerMainAction(false)}
          />
          <TableModalPlayerRaiseAction
            visible={showPlayerRaiseAction}
            duration={100}
            tableId={tableId}
            maxValue={250}
            minValue={50}
            onRaisePress={() => {
              setPlayerRaiseAction(false)
            }}
            onCloseModal={() => {
              setPlayerRaiseAction(false)
              setPlayerMainAction(true)
            }}
          />
          <LobbyReconnectingLoader visible={showReconnectModal} onPress={() => setReconnectModal(false)} />
        </View>
      )
    }
    return tableLoaded ? (
      <Story renderNonScrollableChildren={rendeModals}>
        <View style={styles.Table}>
          <View style={styles.MarkupContainer}>
            <Button title="Opponent" containerStyle={styles.MarkupButton} onPress={triggerOpponentModal} />
            <Button title="Self" containerStyle={styles.MarkupButton} onPress={triggerSelfModal} />
            <Button title="Topup" containerStyle={styles.MarkupButton} onPress={triggerTopupModal} />
            <Button title="Buy-in" containerStyle={styles.MarkupButton} onPress={triggerBuyInModal} />
            <Button
              title="Addon"
              containerStyle={styles.MarkupButton}
              onPress={triggerAddonModal}
              disabled={spectatorModalsDisabled}
            />
            <Button
              title="Double Rebuy"
              containerStyle={styles.MarkupButton}
              onPress={triggerDoubleRebuyModal}
              disabled={spectatorModalsDisabled}
            />
            <Button title="Break" containerStyle={styles.MarkupButton} onPress={toggleTourneyBreakModal} />
            <Button title="Blind" containerStyle={styles.MarkupButton} onPress={toggleTourneyBlindModal} />
            <Button title="ITM" containerStyle={styles.MarkupButton} onPress={toggleTourneyItmModal} />
            <Button title="Bounty" containerStyle={styles.MarkupButton} onPress={toggleTourneyBountyModal} />
            <Button title="Theme" containerStyle={styles.MarkupButton} onPress={triggerThemeModal} />
            <Button title="Common Popup" containerStyle={styles.MarkupButton} onPress={triggerCommonPopup} />
            <Button title="Mini Lobby" containerStyle={styles.MarkupButton} onPress={triggerMiniLobbyModal} />
            <Button title="Settings" containerStyle={styles.MarkupButton} onPress={triggerSettingsModal} />
            <Button title="Player Actions" containerStyle={styles.MarkupButton} onPress={togglePlayerActionModal} />
            <Button title="Reconnect" containerStyle={styles.MarkupButton} onPress={toggleReconnectModal} />
            <Button
              title="Game Stats"
              containerStyle={styles.MarkupButton}
              onPress={triggerGameStatsModal}
              // disabled={statsDisabled}
            />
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
        <ActivityIndicator size="large" />
      </View>
    )
  }),
)
