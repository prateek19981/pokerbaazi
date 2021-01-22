import * as React from 'react'
import { FunctionComponent as Component, useCallback, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalHandHistoryComponent } from './poker-modal-hand-history-component'
import { useGameState } from '../poker-table-main/poker-table-main-state'

interface PokerModalHandHistoryProps { }

export const PokerModalHandHistory: Component<PokerModalHandHistoryProps> = observer(() => {

  const store = useStores()
  const handHistoryRef = useRef(null)

  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showHandHistory.isVisible

  const tableIndex = store.PokerTables.openTables.findIndex(pokerTable => pokerTable === table)
  const gameState = useGameState(tableIndex)

  const { gameSmallBlind, gameBigBlind, handHistory, gameId } = gameState.state || { }

  const [list, setList] = useState([])

  useEffect(() => {
    (async () => {
      if (table && isVisible) {
        handHistoryRef.current.show()
        const handHistory = await table.c.getGameHandHistory()
        setList(handHistory)
      } else {
        handHistoryRef.current.hide()
      }
    })()
  }, [table, isVisible])

  return (
    <PokerModalHandHistoryComponent
      ref={handHistoryRef}
      smallBlind={gameSmallBlind}
      bigBlind={gameBigBlind}
      handHistory={list}
      gameId={gameId}
      setHandHistory={setList}
    />
  )
})
