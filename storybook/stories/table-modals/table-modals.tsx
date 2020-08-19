import React, { FunctionComponent as Component, memo, useEffect, useState } from 'react'
import { Text, View } from 'react-native'
import { styles } from './table-modals.styles'

import { Button } from 'react-native-elements'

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
  TableModalTourneyBreak,
  TableModalTourneyRebuy,
  TableModalTourney,
} from '../../../app/screens'
import { useStores } from '@models'

interface TableModalsProps {
  visible: boolean
  toggleModal: () => void
}

const roomId = 100406
const serverId = 1
const tournamentId = 1
const gameType = 1

export const TableModals: Component<TableModalsProps> = memo(props => {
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
  const [gameJoined, setGameJoined] = useState<boolean>(false)
  const [spectatorModalsDisabled, setSpectatorModalsDisabled] = useState<boolean>(false)
  const [spectatorButtonDisabled, setSpectatorButtonDisabled] = useState<boolean>(false)
  const [playerButtonDisabled, setPlayerButtonDisabled] = useState<boolean>(false)
  const store = useStores()

  useEffect(() => {
    // return () => tableId && store.removeGameTableConnection(tableId)
  }, [])

  const joinSpectatorHandler = async () => {
    if (store.isLoggedIn) {
      try {
        const tableConnectionId = await store.createGameTableConnection(roomId, serverId, tournamentId, gameType)

        await store.CashGameStore.groups.fetch()
        setTableId(tableConnectionId.toString())
        setSpectatorModalsDisabled(true)
        setSpectatorButtonDisabled(true)
      } catch (error) {
        console.error('Error at joinSpectatorHandler: ', error)
      }
    }
  }

  const joinPlayerHandler = async () => {
    if (store.isLoggedIn) {
      try {
        await store.CashGameStore.groups.fetch()
        if (!store.CashGameStore.groups.isLoading) {
          const group = store.CashGameStore.groups.list[0]
          if (!store.CashGameStore.tables.isLoading) {
            await store.CashGameStore.tables.getCashGameTableList(group.gameId, 1, group.coinType, group.bigBlind)

            const table = store.CashGameStore.tables.list[0]

            const tableConnectionId = await store.createGameTableConnection(
              table.roomId,
              table.serverId,
              table.tournamentId,
              table.gameType,
            )
            const gameTable = store.GameTables.get(tableConnectionId.toString())
            const tableConnector = gameTable.tableConnector
            await gameTable.reserveSeat(0, true)
            setTableId(tableConnectionId.toString())
            setSpectatorModalsDisabled(false)
            setPlayerButtonDisabled(true)
          }
        }

        // tableConnector.on('reserveSeat', async data => {
        //   await gameTable.joinGame(0, 100, true)
        // })
        // tableConnector.on('userJoinGame', async data => {
        //   setGameJoined(true)
        // })
      } catch (error) {
        console.error('Error at joinPlayerHandler: ', error)
      }
    }
  }

  return (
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
        />
      </View>
      <View style={{ opacity: showSelfPopup ? 1 : 0 }}>
        <TableModalOpponent
          routeName={'CashGame'}
          keyName={'self'}
          visible={showSelfPopup}
          toggleModal={() => setSelfPopup(!showSelfPopup)}
          tableId={tableId}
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
      <View style={{ opacity: showBreakPopup ? 1 : 0 }}>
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
      <View style={{ opacity: showBlindPopup ? 1 : 0 }}>
        <TableModalTourney
          titleKey="Blind"
          blindStructure="Money"
          visible={showBlindPopup}
          toggleModal={() => setBlindPopup(!showBlindPopup)}
          tableId={tableId}
        />
      </View>
      <View style={{ opacity: showItmPopup ? 1 : 0 }}>
        <TableModalTourney
          titleKey="ITM"
          descriptiveText="LessThanEqualThree"
          visible={showItmPopup}
          toggleModal={() => setItmPopup(!showItmPopup)}
          tableId={tableId}
        />
      </View>
      <View style={{ opacity: showBountyPopup ? 1 : 0 }}>
        <TableModalTourney
          titleKey="ITM"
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
        <TableModalCommon visible={showCommonPopup} toggleModal={() => setCommonPopup(!showCommonPopup)} />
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
        <TableModalGameTableStats
          visible={showGameStats}
          toggleModal={() => setGameStats(!showGameStats)}
          tableId={tableId}
        />
      </View>
      <View style={styles.MarkupContainer}>
        <Button
          title="Opponent"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setOpponentPopup(true)
          }}
        />
        <Button
          title="Self"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setSelfPopup(true)
          }}
        />
        <Button
          title="Topup"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setTopupPopup(true)
          }}
        />
        <Button
          title="Normal Rebuy"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setRebuyPopup(true)
          }}
        />
        <Button
          title="Addon"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setAddonPopup(true)
          }}
          disabled={spectatorModalsDisabled}
        />
        <Button
          title="Double Rebuy"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setDoubleRebuyPopup(true)
          }}
          disabled={spectatorModalsDisabled}
        />
        <Button
          title="Break"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setBreakPopup(true)
          }}
        />
        <Button
          title="Blind"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setBlindPopup(true)
          }}
        />
        <Button
          title="ITM"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setItmPopup(true)
          }}
        />
        <Button
          title="Bounty"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setBountyPopup(true)
          }}
        />
        <Button
          title="Theme"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setThemePopup(true)
          }}
        />
        <Button
          title="Common Popup"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setCommonPopup(true)
          }}
        />
        <Button
          title="Mini Lobby"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setMiniLobbyPopup(true)
          }}
        />
        <Button
          title="Settings"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setTableSettingsPopup(true)
          }}
        />
        <Button
          title="Game Stats"
          containerStyle={styles.MarkupButton}
          onPress={() => {
            setModalLayer(false)
            setGameStats(true)
          }}
        />
      </View>
      <View style={{ justifyContent: 'space-evenly' }}>
        <Text style={{ textAlign: 'center', paddingVertical: 15 }}>Join table as a Spectator/Player.</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', alignItems: 'center' }}>
          <Button
            containerStyle={{ width: 120, marginVertical: 5, marginRight: 5 }}
            title={'Spectator'}
            onPress={joinSpectatorHandler}
            disabled={spectatorButtonDisabled}
          />
          <Button
            containerStyle={{ width: 120, marginVertical: 5, marginLeft: 5 }}
            title={'Player'}
            onPress={joinPlayerHandler}
            disabled={playerButtonDisabled}
          />
        </View>
      </View>
    </View>
  )
})
