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
        const data = await table.c.getProfitLossDetails()
        table.updateModel(data)
        if (table.isSeated) {
          const data = await table.c.getUserStatistics()
          table.updateModel(data)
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
