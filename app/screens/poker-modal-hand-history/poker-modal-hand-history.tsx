import * as React from 'react'
import { FunctionComponent as Component, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalHandHistoryComponent } from './poker-modal-hand-history-component'

interface PokerModalHandHistoryProps {}

export const PokerModalHandHistory: Component<PokerModalHandHistoryProps> = observer(() => {

  const store = useStores()
  const table = store.PokerTables.getActiveTable() || {}
  const handHistoryRef = useRef(null)

  useEffect(() => {
    (async () => {
      if (table && store.PokerModals.showHandHistory) {
        await table.getGameHandHistory()
        handHistoryRef.current.show()
      } else {
        handHistoryRef.current.hide()
      }
    })()
  }, [table, store.PokerModals.showHandHistory])

  return (
    <PokerModalHandHistoryComponent
      ref={handHistoryRef}
      smallBlind={table.smallBlind}
      bigBlind={table.bigBlind}
      gameVariant={table.gameVariant}
      handStrengthDetails={table.handStrengthDetails?.handStrengthDetails}
    />
  )
})
