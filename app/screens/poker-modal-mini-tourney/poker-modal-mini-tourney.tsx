import React, { FunctionComponent as Component, useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { PokerModalMiniTourneyComponent } from './poker-modal-mini-tourney-component'
import { Alert } from 'react-native'
import { useGameState } from '../poker-table-main/poker-table-main-state'

export const PokerModalMiniTourney: Component = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showMiniTourneyLobby.isVisible
  const tableIndex = store.PokerTables.openTables.findIndex(pokerTable => pokerTable === table)

  const gameState = useGameState(tableIndex)

  const { tourneyId, gameType } = table || { }

  const { gameTourneyStakeDetails, isAddOnAvailable, gameLevel } = gameState.state || { }
  const pokerTableModalRef = useRef(null)
  const miniTounreyRef = useRef(null)
  const [list, setList] = useState([])

  const onTablePress = useCallback(async item => {

    const tableInfo = await table.c.spectateTourneyTable(item.tableId, item.gameType)
    if (tableInfo && tableInfo.maxPlayers <= 8) {
      if (store.PokerTables.canJoinTables) {
        miniTounreyRef.current.hide()
        navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] })
      } else {
        Alert.alert(
          'Maximum Tables Opened',
          'You are only allowed to open 3 tables at a time',
          [
            // { text: 'Go to my tables', onPress: () => { navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] }) } },
            { text: 'OK', onPress: () => { } }
          ]
        )
      }
    } else {
      console.warn('Current app does not support 9-player tables!')
    }

  }, [table])

  useEffect(() => {
    (async () => {
      if (table && table.connected && isVisible) {

        miniTounreyRef.current.show()
        miniTounreyRef.current && miniTounreyRef.current.toggleLoader(true)

        const gameMiniTourney = await table.c.getTourneyDetails(tourneyId, gameType)
        setList(gameMiniTourney)
        miniTounreyRef.current && miniTounreyRef.current.toggleLoader(false)

      } else {
        miniTounreyRef.current.hide()
        miniTounreyRef.current && miniTounreyRef.current.toggleLoader(false)
      }

    })()
  }, [table && table.connected, isVisible])

  return (
    <PokerModalMiniTourneyComponent
      ref={miniTounreyRef}
      data={list}
      stakeDetails={gameTourneyStakeDetails}
      onTablePress={onTablePress}
      isAddOnAvailable={isAddOnAvailable}
      gameLevel={gameLevel}
    />
  )
})
