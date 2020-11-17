import * as React from 'react'
import { FunctionComponent as Component, useEffect, useRef } from 'react'
import { observer } from 'mobx-react-lite'
import { useStores } from '@models'
import { PokerModalHandHistoryComponent } from './poker-modal-hand-history-component'

interface PokerModalHandHistoryProps {}

export const PokerModalHandHistory: Component<PokerModalHandHistoryProps> = observer(() => {

  const store = useStores()
  const table = store.PokerTables.getActiveTable()
  const handHistoryRef = useRef(null)
  const isVisible = store.PokerTables.showHandHistory.isVisible

  useEffect(() => {
    (async () => {
      if (table && isVisible) {
        handHistoryRef.current.show()
        const data = await table.c.getGameHandHistory()
        table.updateModel(data)
      } else {
        handHistoryRef.current.hide()
      }
    })()
  }, [table, isVisible])

  return (
    <PokerModalHandHistoryComponent
      ref={handHistoryRef}
      smallBlind={table.gameSmallBlind}
      bigBlind={table.gameBigBlind}
      handHistory={table.handHistory}
    />
  )
})
