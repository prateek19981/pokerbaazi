import React, { useEffect, useRef } from 'react'
import { View } from 'react-native'
import { useStores } from '@models'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { styles } from './table.styles'

export interface TableProps {
  route: {
    params: {
      tableId: string
    }
  }
}

const animationEvent = [
  'dealCards',
  'showSpinner',
  'stopShowSpinner',
  'revealCards',
  'showWinning',
  'collectChips',
  'betChips',
  'showStaticChips',
  'shiftSeats',
  'resetGameTableConfig',
  'roomConfig',
  'initialCaption',
  'showCardsOnAvatar',
  'showStaticTableCards',
  'showBackCards',
  'resetUserActionBadge',
  'removeBackCards',
  'potSplitAnimation',
  'showTourneyMessage',
  'showAddOnModal',
  'showReBuyModal',
  'showDealerCards',
]

export const Table: React.FunctionComponent<TableProps> = ({ route }) => {
  const store = useStores()
  const { tableId } = route.params
  const tableConnector = useRef(store.GameTables.get(tableId).tableConnector).current

  useEffect(() => {
    animationEvent.forEach(event => {
      tableConnector.on(event, data => {
        console.log('Event: ', event, JSON.stringify(data))
      })
    })
    return () => {
      if (store.isLoggedIn) {
        tableConnector.removeAllListeners()
        const table = store.GameTables.get(tableId)
        table && table.disconnectGameSocket()
      }
    }
  }, [])

  return <View style={styles.Container} />
}
