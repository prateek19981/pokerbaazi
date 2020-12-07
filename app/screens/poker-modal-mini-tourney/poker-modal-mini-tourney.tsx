import React, { FunctionComponent as Component, useCallback, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { PokerModalMiniTourneyComponent } from './poker-modal-mini-tourney-component'
import { InteractionManager } from 'react-native'

export const PokerModalMiniTourney: Component = observer(() => {
  const store = useStores()
  const navigation = useNavigation()

  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showMiniTourneyLobby.isVisible
  const { gameMiniTourney, gameTourneyStakeDetails, paidPlayers, isAddOnAvailable } = table || { }

  const pokerTableModalRef = useRef(null)
  const miniTounreyRef = useRef(null)

  const onTablePress = useCallback(async item => {
    const tableInfo = await table.spectateTourneyTable(item.tableId, item.gameType)
    if (tableInfo) {
      miniTounreyRef.current.hide()
      navigation.navigate('PokerTableMain', { openTableIds: [tableInfo] })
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
      paidPlayers={paidPlayers}
      isAddOnAvailable={isAddOnAvailable}
    />
  )
})
