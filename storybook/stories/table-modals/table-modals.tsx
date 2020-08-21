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
  TableModalRebuy,
  TableModalSettings,
  TableModalTheme,
  TableModalTopup,
  TableModalTourney,
  TableModalTourneyBreak,
  TableModalTourneyRebuy,
} from '@screens'

interface TableModalsProps {
  visible: boolean
  toggleModal: () => void
}

const roomId = 103329
const serverId = 1
const tournamentId = 1
const gameType = 1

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
    const [loading, setLoading] = useState<boolean>(false)
    const [tableLoaded, setTableLoaded] = useState<boolean>(false)
    const [statsDisabled, setStatsDisabled] = useState<boolean>(true)

    const store = useStores()
    const gameTable = tableId && store.GameTables.get(tableId)

    const toggleGameStats = useRef(value => {
      setGameStats(value)
    }).current

    // @ts-ignore
    const opponentIcon = () => {
      if (gameTable && gameTable.seatInfoDataList.length) {
        return 'avatar-' + (gameTable.seatInfoDataList[0].avatarId % 8)
      }
      return 'avatar-0'
    }

    useEffect(() => {
      (async () => {
        if (store.isLoggedIn) {
          try {
            const tableConnectionId = await store.createGameTableConnection(roomId, tournamentId, serverId, gameType)
            setTableId(tableConnectionId.toString())
            setTableLoaded(true)
          } catch (error) {
            console.error('Error at joinSpectatorHandler: ', error)
          }
        }
      })()

      return () => {
        store.removeGameTableConnection(hash(`table-${roomId}-${tournamentId}-${serverId}-${gameType}`))
      }
    }, [])

    // @ts-ignore
    async function getTable(table) {
      let found
      for (let k = 0; k < table.length; k++) {
        const ele = table[k]
        if (ele.maxPlayersCount > ele.currentPlayersCount) {
          const tableConnectionId = await store.createGameTableConnection(
            ele.roomId,
            ele.tournamentId,
            +ele.serverId,
            ele.gameType,
          )
          const gameTable = store.GameTables.get(tableConnectionId.toString())
          for (let i = 0; i < ele.maxPlayersCount; i++) {
            found = true
            for (let j = 0; j < gameTable.seatInfoDataList.length; j++) {
              if (i === gameTable.seatInfoDataList[j].seatId) {
                found = false
                break
              }
            }
            if (found) {
              store.removeGameTableConnection(
                hash(`table-${ele.roomId}-${ele.tournamentId}-${Number(ele.serverId)}-${ele.gameType}`),
              )
              return { table: ele, seatIndex: i }
            }
          }
        }
      }
    }

    const joinPlayerHandler = async () => {
      setLoading(true)
      try {
        await store.CashGameStore.groups.subscribe()
        if (!store.CashGameStore.groups.isLoading) {
          const group = store.CashGameStore.groups.filteredList[0]
          if (!store.CashGameStore.tables.isLoading) {
            await store.CashGameStore.tables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)
            const table = store.CashGameStore.tables.filteredList
            const tableDetails: any = await getTable(table)
            const tableConnectionId = await store.createGameTableConnection(
              tableDetails.table.roomId,
              tableDetails.table.tournamentId,
              +tableDetails.table.serverId,
              tableDetails.table.gameType,
            )
            const gameTable = store.GameTables.get(tableConnectionId.toString())
            await gameTable.reserveSeat(tableDetails.seatIndex, true)
            await gameTable.joinGame(tableDetails.seatIndex, 50, false)
            setTableId(tableConnectionId.toString())
            setSpectatorModalsDisabled(false)
            setPlayerButtonDisabled(true)
          }
        }
        setLoading(false)
        setStatsDisabled(false)
      } catch (error) {
        setLoading(false)
        console.error('Error at joinPlayerHandler: ', error)
      }
    }

    const logoutHandler = async () => {
      if (store.isLoggedIn) {
        store.removeGameTableConnection(hash(`table-${roomId}-${tournamentId}-${serverId}-${gameType}`))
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

    return tableLoaded ? (
      <View style={styles.Table}>
        <View style={{ opacity: showOpponentPopup ? 1 : 0 }}>
          <TableModalOpponent
            routeName={'Tourney'}
            keyName={'opponent'}
            visible={showOpponentPopup}
            toggleModal={() => {
              setOpponentPopup(!showOpponentPopup)
            }}
            tableId={tableId}
            userNickName={gameTable && gameTable.seatInfoDataList.length && gameTable.seatInfoDataList[0].userName}
            userLevelText={gameTable && gameTable.seatInfoDataList.length && gameTable.seatInfoDataList[0].level}
            userAvatarIcon={opponentIcon()}
            opponent={showOpponentPopup}
          />
        </View>
        <View style={{ opacity: showSelfPopup ? 1 : 0 }}>
          <TableModalOpponent
            routeName={'CashGame'}
            keyName={'self'}
            visible={showSelfPopup}
            toggleModal={() => setSelfPopup(!showSelfPopup)}
            tableId={tableId}
            userNickName={store.UserInfoStore.userNickname}
            userLevelText={store.UserInfoStore.userLevel}
            userAvatarIcon={store.UserInfoStore.avatarImage}
          />
        </View>
        <View style={{ opacity: showTopupPopup ? 1 : 0 }}>
          <TableModalTopup
            visible={showTopupPopup}
            toggleModal={() => setTopupPopup(!showTopupPopup)}
            tableId={tableId}
          />
        </View>
        <View style={{ opacity: showRebuyPopup ? 1 : 0 }}>
          <TableModalTourneyRebuy
            visible={showRebuyPopup}
            toggleModal={() => setRebuyPopup(!showRebuyPopup)}
            tableId={tableId}
          />
        </View>
        <View>
          <TableModalTourneyBreak
            addOnBreak={false}
            visible={showBreakPopup}
            toggleModal={() => setBreakPopup(!showBreakPopup)}
            tableId={tableId}
          />
        </View>
        <View style={{ opacity: showAddonPopup ? 1 : 0 }}>
          <TableModalAddon
            visible={showAddonPopup}
            toggleModal={() => setAddonPopup(!showAddonPopup)}
            tableId={tableId}
          />
        </View>
        <View>
          <TableModalTourney
            titleKey="Blind"
            blindStructure="Money"
            visible={showBlindPopup}
            toggleModal={() => setBlindPopup(!showBlindPopup)}
            tableId={tableId}
          />
        </View>
        <View>
          <TableModalTourney
            titleKey="ITM"
            descriptiveText="LessThanEqualThree"
            visible={showItmPopup}
            toggleModal={() => setItmPopup(!showItmPopup)}
            tableId={tableId}
          />
        </View>
        <View>
          <TableModalTourney
            titleKey="Bounty"
            tourneyBounty={true}
            visible={showBountyPopup}
            toggleModal={() => setBountyPopup(!showBountyPopup)}
            tableId={tableId}
          />
        </View>
        <View style={{ opacity: showDoubleRebuyPopup ? 1 : 0 }}>
          <TableModalRebuy
            routeKey="Double Re-buy"
            visible={showDoubleRebuyPopup}
            toggleModal={() => setDoubleRebuyPopup(!showDoubleRebuyPopup)}
            tableId={tableId}
          />
        </View>
        <View style={{ opacity: showCommonPopup ? 1 : 0 }}>
          <TableModalCommon
            visible={showCommonPopup}
            showCommonPopup={{
              buttons: [
                {
                  label: 'Okay',
                  handler: () => {
                    setCommonPopup(!showCommonPopup)
                  },
                },
                {
                  label: 'Cancel',
                  handler: () => {
                    setCommonPopup(!showCommonPopup)
                  },
                },
                {
                  label: 'Done',
                  handler: () => {
                    setCommonPopup(!showCommonPopup)
                  },
                },
              ],
              text:
                'This is the body of the popup alert. This can stretch to 2 lines. Let’s make sure the content doesn’t go abov 3 lines maximum. Adding some extra text to accommodate 4 lines in this content.',
            }}
          />
        </View>
        <View style={{ opacity: showThemePopup ? 1 : 0 }}>
          <TableModalTheme visible={showThemePopup} toggleModal={() => setThemePopup(!showThemePopup)} />
        </View>
        <View style={{ opacity: showMiniLobbyPopup ? 1 : 0 }}>
          <TableModalMiniTourney
            visible={showMiniLobbyPopup}
            toggleModal={() => setMiniLobbyPopup(!showMiniLobbyPopup)}
          />
        </View>
        <View style={{ opacity: showTableSettingsPopup ? 1 : 0 }}>
          <TableModalSettings
            visible={showTableSettingsPopup}
            toggleModal={() => setTableSettingsPopup(!showTableSettingsPopup)}
          />
        </View>
        <View style={{ opacity: showGameStats ? 1 : 0 }}>
          <TableModalGameTableStats visible={showGameStats} toggleModal={toggleGameStats} tableId={tableId} />
        </View>
        <View style={styles.MarkupContainer}>
          <Button
            title="Opponent"
            containerStyle={styles.MarkupButton}
            onPress={triggerOpponentModal}
          />
          <Button
            title="Self"
            containerStyle={styles.MarkupButton}
            onPress={triggerSelfModal}
          />
          <Button
            title="Topup"
            containerStyle={styles.MarkupButton}
            onPress={triggerTopupModal}
          />
          <Button
            title="Buy-in"
            containerStyle={styles.MarkupButton}
            onPress={triggerBuyInModal}
          />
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
          <Button
            title="Theme"
            containerStyle={styles.MarkupButton}
            onPress={triggerThemeModal}
          />
          <Button
            title="Common Popup"
            containerStyle={styles.MarkupButton}
            onPress={triggerCommonPopup}
          />
          <Button
            title="Mini Lobby"
            containerStyle={styles.MarkupButton}
            onPress={triggerMiniLobbyModal}
          />
          <Button
            title="Settings"
            containerStyle={styles.MarkupButton}
            onPress={triggerSettingsModal}
          />
          <Button
            title="Game Stats"
            containerStyle={styles.MarkupButton}
            onPress={triggerGameStatsModal}
            disabled={statsDisabled}
          />
        </View>
        <View style={styles.JoinTableContainer}>
          <Text style={styles.JoinTableLabel}>Join table as a Player.</Text>
          <View style={styles.PlayerButtonContainer}>
            <Button
              containerStyle={styles.PlayerButton}
              title="Player"
              onPress={joinPlayerHandler}
              loadingStyle={styles.PlayerLoader}
              disabled={playerButtonDisabled}
              loading={loading}
            />
          </View>
          <Button
            containerStyle={styles.LogoutButtonContainer}
            title="Logout"
            buttonStyle={styles.LogoutButton}
            onPress={logoutHandler}
          />
        </View>
      </View>
    ) : (
      <View style={styles.ActivityIndicatorContainer}>
        <ActivityIndicator size="large" />
      </View>
    )
  }),
)
