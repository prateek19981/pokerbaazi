import React, { FunctionComponent as Component, useCallback, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { PokerModalMiniTourneyComponent } from './poker-modal-mini-tourney-component'
import { Alert, InteractionManager } from 'react-native'

export const PokerModalMiniTourney: Component = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showMiniTourneyLobby.isVisible
  const { gameMiniTourney, gameTourneyStakeDetails, isAddOnAvailable, gameLevel } = table || { }

  const pokerTableModalRef = useRef(null)
  const miniTounreyRef = useRef(null)

  const onTablePress = useCallback(async item => {

    const tableInfo = await table.spectateTourneyTable(item.tableId, item.gameType)
    if (store.PokerTables.canJoinTables) {
      if (tableInfo) {
        miniTounreyRef.current.hide()
        navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] })
      }
    } else {
      Alert.alert(
        'You are only allowed to open 3 tables at a time',
        null,
        [
          // { text: 'Go to my tables', onPress: () => { navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] }) } },
          { text: 'OK', onPress: () => { } }
        ]
      )
    }

  }, [table])

  useEffect(() => {
    (async () => {
      if (table && table.connected && isVisible) {

        miniTounreyRef.current.show()
        miniTounreyRef.current && miniTounreyRef.current.toggleLoader(true)

        await table.getMiniTourneyDetails()

        miniTounreyRef.current && miniTounreyRef.current.toggleLoader(false)

      } else {
        miniTounreyRef.current.hide()
      }

    })()
  }, [table && table.connected, isVisible])

  return (
    <PokerModalMiniTourneyComponent
      ref={miniTounreyRef}
      data={gameMiniTourney}
      stakeDetails={gameTourneyStakeDetails}
      onTablePress={onTablePress}
      isAddOnAvailable={isAddOnAvailable}
      gameLevel={gameLevel}
    />
  )
})
