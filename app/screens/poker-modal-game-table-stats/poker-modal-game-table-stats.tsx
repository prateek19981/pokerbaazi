import React, { FunctionComponent as Component, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalGameTableStatsComponent } from './poker-modal-game-table-stats-component'

export const PokerModalGameTableStats: Component = observer(() => {
  const store = useStores()
  const table = store.PokerTables.getActiveTable()
  const isVisible = store.PokerTables.showGameStats.isVisible
  const { userSeated, gameAntiBankingTime, gameStats, userProfitLossList } = table || {}

  const gameStatsModalRef = useRef(null)

  useEffect(() => {
    (async () => {
      if (table && table.connected && isVisible) {
        gameStatsModalRef.current && gameStatsModalRef.current.show()
        gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader(true)
        await table.c.getProfitLossDetails()
        if (table.isSeated) {
          await table.c.getUserStatistics()
        }

        gameStatsModalRef.current && gameStatsModalRef.current.toggleLoader(false)
      } else {
        gameStatsModalRef.current && gameStatsModalRef.current.hide()
      }
    })()
  }, [table && table.connected, isVisible])

  return (
    <PokerModalGameTableStatsComponent
      ref={gameStatsModalRef}
      userName={store.AuthDetails.userNickname}
      userStats={gameStats}
      profitLossData={userProfitLossList}
      isSeated={userSeated}
      time={gameAntiBankingTime}
    />
  )
})
