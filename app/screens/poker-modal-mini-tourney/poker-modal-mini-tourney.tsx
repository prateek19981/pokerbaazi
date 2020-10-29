import React, { FunctionComponent as Component, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalMiniTourneyComponent } from './poker-modal-mini-tourney-component'

export const PokerModalMiniTourney: Component = observer(() => {
  const store = useStores()
  const table = store.PokerTables.getActiveTable()

  const pokerTableModalRef = useRef(null)

  useEffect(() => {
    (async () => {
      // if (table && store.PokerModals.showGameStats.isVisible) {
      //   pokerTableModalRef.current && pokerTableModalRef.current.show()
      //   pokerTableModalRef.current && pokerTableModalRef.current.toggleLoader(true)
      //   await table.getProfitLossDetails()
      //   if (table.isSeated) {
      //     await table.getUserStatistics()
      //   }
      //
      //   pokerTableModalRef.current && pokerTableModalRef.current.toggleLoader(false)
      // } else {
      //   pokerTableModalRef.current && pokerTableModalRef.current.hide()
      // }
    })()
  }, [table, store.PokerModals.showGameStats.isVisible])

  const { isSeated, roomSpecs } = table || {}
  const time = roomSpecs && roomSpecs.antiBankingTime

  return (
    <PokerModalMiniTourneyComponent
      visible={!!store.PokerModals.showMiniTourneyLobby}
      onCloseModal={() => store.PokerModals.setShowMiniTourneyLobby(false)}
    />
  )
})
