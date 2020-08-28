import React, { useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Alert, View, TouchableOpacity, Image } from 'react-native'
import { useStores } from '@models'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { styles } from './game-table.styles'
import assets from './assets/table.images'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'

export interface TableProps {
  route: {
    params: {
      index: number
      roomId: number
      serverId: number
      tournamentId: number
      gameType: number
      lobbyId: number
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

export const GameTable: React.FunctionComponent<TableProps> = observer(({ route }) => {
  const { index, roomId, serverId, tournamentId, gameType, lobbyId } = route.params
  const store = useStores()
  const navigation = useNavigation()

  const [tableId, setTableId] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [similarTableFound, setSimilarTableFound] = useState(true)
  const tableConnector = useRef(null)
  let timer = useRef(null).current
  let table = store.GameTables.get(tableId)

  const joinTableHandler = async () => {
    try {
      const tableConnectionId = store.getTableConnectorId(roomId, tournamentId, serverId, lobbyId)
      setTableId(tableConnectionId)
      await store.initializeGameTable(tableConnectionId, roomId, tournamentId, serverId, lobbyId)
      table = store.GameTables.get(tableConnectionId.toString())

      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.error('Error at joinPlayerHandler: ', error)
    }
  }

  const joinSimilarTableHandler = async () => {
    try {
      const table = Array.from(store.GameTables)[store.GameTables.size - 1][1]
      const similarTableId = await table.getSimilarTable()

      if (similarTableId) {
        setTableId(similarTableId)
        setLoading(false)
      } else {
        setLoading(false)
        setSimilarTableFound(false)
        Alert.alert("Didn't find a similar table")
      }
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    (async () => {
      similarTableFound &&
        (timer = setTimeout(async () => {
          if (index === 0) await joinTableHandler()
          else await joinSimilarTableHandler()
        }, 600))
    })()
    return () => {
      if (store.isLoggedIn && tableConnector.current) {
        tableConnector.current.removeAllListeners()
        const table = store.GameTables.get(tableId.toString())
        table && table.disconnectGameSocket()
      }
      if (timer) {
        clearTimeout(timer)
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

  if (!loading) {
    return (
      <View style={styles.Container} >
        <View style={styles.BottomMenu}>
          <TouchableOpacity onPress={() => {}}>
            <Image style={styles.BottomButton} source={assets.handHistory} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {}}>
            <Image style={styles.BottomButton} source={assets.playerChat} />
          </TouchableOpacity>
        </View>
      </View>
    )
  } else return <ActivityIndicator style={styles.Container} size="large" />
})
