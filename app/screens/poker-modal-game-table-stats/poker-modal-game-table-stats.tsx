import React, { FunctionComponent as Component, useEffect, useRef, useState } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalGameTableStatsComponent } from './poker-modal-game-table-stats-component'
import { useGameState } from '../poker-table-main/poker-table-main-state'

export const PokerModalGameTableStats: Component = observer(() => {
  const store = useStores()
  const table = store.PokerTables.activeTable
  const isVisible = store.PokerTables.showGameStats.isVisible

  const [list, setList] = useState({ userProfitLossList: [], gameStats: {} })

  const tableIndex = store.PokerTables.openTables.findIndex(pokerTable => pokerTable === table)
  const gameState = useGameState(tableIndex)

  const { userSeated, gameAntiBankingTime } = gameState.state || { }
  const gameStatsModalRef = useRef(null)

  useEffect(() => {
    (async () => {
      if (table && table.connected && isVisible) {
        console.log('1')
        gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader('game', true)
        gameStatsModalRef.current && gameStatsModalRef.current.show()
        const userProfitLossList = await table.c.getProfitLossDetails()
        let gameStatsData = { gameStats: {} }
        if (userSeated) {
          gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader('session', true)
          gameStatsData = await table.c.getUserStatistics()
        }

        setList({ userProfitLossList, gameStats: gameStatsData?.gameStats ?? { } })

        gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader('session', false)
        gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader('game', false)
      } else {
        gameStatsModalRef.current && gameStatsModalRef.current.hide()
      }
    })()
  }, [table && table.connected, isVisible])

  return (
    <PokerModalGameTableStatsComponent
      ref={gameStatsModalRef}
      username={store.AuthDetails.userNickname}
      userStats={list.gameStats}
      profitLossData={list.userProfitLossList}
      isSeated={userSeated}
      time={gameAntiBankingTime}
    />
  )
})
