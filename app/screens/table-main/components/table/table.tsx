import React, { useEffect, useRef } from 'react'
import { View, TouchableOpacity, Image } from 'react-native'
import { useStores } from '@models'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { styles } from './table.styles'
import assets from './assets/table.images'
import { observer } from 'mobx-react-lite'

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

export const Table: React.FunctionComponent<TableProps> = observer(({ route }) => {
  const store = useStores()
  const { tableId } = route.params
  const table = store.GameTables.get(tableId)
  const tableConnector = useRef(null)

  useEffect(() => {
    return () => {
      if (store.isLoggedIn) {
        tableConnector.current.removeAllListeners()
        const table = store.GameTables.get(tableId)
        table && table.disconnectGameSocket()
      }
    }
  }, [])

  useEffect(() => {
    if (table) {
      tableConnector.current = store.GameTables.get(tableId).tableConnector
      animationEvent.forEach(event => {
        tableConnector.current.on(event, data => {
          console.log('Event:', event, JSON.stringify(data))
        })
      })
    }
  }, [table])

  return (
    <View style={styles.Container} >
      {/*<View style={styles.BottomContainer}>*/}
        <View style={styles.BottomMenu}>
          <TouchableOpacity onPress={() => {}}>
            <Image style={styles.BottomButton} source={assets.handHistory} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {}}>
            <Image style={styles.BottomButton} source={assets.playerChat} />
          </TouchableOpacity>
        </View>
      {/*</View>*/}
    </View>
  )
})
