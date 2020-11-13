import React, { FunctionComponent as Component, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalMiniTourneyComponent } from './poker-modal-mini-tourney-component'

export const PokerModalMiniTourney: Component = observer(() => {
  const store = useStores()
  const table = store.PokerTables.getActiveTable()

  const pokerTableModalRef = useRef(null)
  const miniTounreyRef = useRef(null)

  useEffect(() => {
    (async () => {

      if (table && store.PokerTables.showMiniTourneyLobby) {
        miniTounreyRef.current.show()
      }

    })()
  }, [table, store.PokerTables.showMiniTourneyLobby])

  const { isSeated, tableInfo } = table || {}
  const time = tableInfo && tableInfo.antiBankingTime

  return (
    <PokerModalMiniTourneyComponent
      ref={miniTounreyRef}
      visible={!!store.PokerTables.showMiniTourneyLobby}
      onCloseModal={() => store.PokerTables.setShowMiniTourneyLobby(false)}
    />
  )
})
