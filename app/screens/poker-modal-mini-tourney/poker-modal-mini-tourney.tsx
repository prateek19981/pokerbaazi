import React, { FunctionComponent as Component, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalMiniTourneyComponent } from './poker-modal-mini-tourney-component'

export const PokerModalMiniTourney: Component = observer(() => {
  const store = useStores()
  const table = store.PokerTables.getActiveTable()

  const pokerTableModalRef = useRef(null)
  const miniTounreyRef = useRef(null)

  // console.log('value of tourney', store.PokerModals.showMiniTourneyLobby)
  useEffect(() => {
    (async () => {

      if (table && store.PokerModals.showMiniTourneyLobby) {
        miniTounreyRef.current.show()
      }

    })()
  }, [table, store.PokerModals.showMiniTourneyLobby])

  const { isSeated, tableInfo } = table || {}
  const time = tableInfo && tableInfo.antiBankingTime

  return (
    <PokerModalMiniTourneyComponent
      ref={miniTounreyRef}
      visible={!!store.PokerModals.showMiniTourneyLobby}
      onCloseModal={() => store.PokerModals.setShowMiniTourneyLobby(false)}
    />
  )
})
