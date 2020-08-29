import React, { useCallback, useEffect, useRef, useState } from 'react'
import { ActivityIndicator, Alert, View, TouchableOpacity, Image } from 'react-native'
import { useStores } from '@models'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { styles } from './game-table.styles'
import assets from './assets/table.images'
import { observer } from 'mobx-react-lite'
import { useNavigation } from '@react-navigation/native'
import { TableModalPlayerAction, TableModalPlayerRaiseAction } from '@screens'
import { Button } from 'react-native-elements'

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
interface UserActions {
  callAmount?: number
  check?: boolean
  fold?: boolean
  raised?: { max: number; min: number }
}
export const GameTable: React.FunctionComponent<TableProps> = observer(({ route }) => {
  const { index, roomId, serverId, tournamentId, gameType, lobbyId } = route.params
  const store = useStores()
  const navigation = useNavigation()

  const [tableId, setTableId] = useState<string>('')
  const [loading, setLoading] = useState<boolean>(true)
  const [similarTableFound, setSimilarTableFound] = useState<boolean>(true)
  const [showUserActions, setShowUserActions] = useState<boolean>(false)
  const [showUserRaiseAction, setShowUserRaiseAction] = useState<boolean>(false)

  const userActions = useRef<UserActions>({}).current
  const tableConnector = useRef(null)
  const timer = useRef(null).current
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
  const userTurnRemainingTimeHandler = data => {
    const userTurn = data && +data.whoseTurn === table.seatId
    if (userTurn) {
      const userTurnOptions = data.userTurnOptions
      if (userTurnOptions) {
        userActions.callAmount = userTurnOptions.callAmount
        userActions.check = userTurnOptions.check
        userActions.fold = userTurnOptions.fold
        userActions.raised = userTurnOptions.raised
      }
    }
    setShowUserActions(userTurn)
  }
  const showRaiseSlider = useRef(() => {
    setShowUserRaiseAction(true)
  }).current

  const hideRaiseSlider = useRef(() => {
    setShowUserRaiseAction(false)
  }).current

  const hideUserActions = useRef(() => {
    setShowUserActions(false)
    setShowUserRaiseAction(false)
  }).current

  const dataEvents = [{ eventName: 'userTurnRemainingTime', handler: userTurnRemainingTimeHandler }]

  useEffect(() => {
    (async () => {
      if (index === 0) await joinTableHandler()
      else await joinSimilarTableHandler()
    })()
    return () => {
      if (store.isLoggedIn && table) {
        store.removeGameTableConnection(table.identifier)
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
      dataEvents.forEach(event => {
        tableConnector.current.on(event.eventName, event.handler)
      })
    }
  }, [table])

  const takeSeat = async seatIndex => {
    await table.reserveSeat(seatIndex, true)

    if (table.isReserved) {
      await table.joinGame(seatIndex, table.minBuyIn, false)
    }
  }

  console.log('GameTable - RENDER', table && table.seatId)

  if (!loading) {
    return (
      <View style={styles.Container}>
        <View style={styles.BottomMenu}>
          <TouchableOpacity onPress={() => {}}>
            <Image style={styles.BottomButton} source={assets.handHistory} />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => {}}>
            <Image style={styles.BottomButton} source={assets.playerChat} />
          </TouchableOpacity>
        </View>
        <Button
          title={'Take Seat'}
          onPress={() => {
            takeSeat(1).catch(error => console.log('Error while seating', error))
          }}
        />
        <TableModalPlayerAction
          tableId={tableId}
          visible={showUserActions && !showUserRaiseAction}
          callAmount={userActions.callAmount}
          check={userActions.check}
          fold={userActions.fold}
          raised={!!userActions.raised}
          duration={20}
          onRaisePress={showRaiseSlider}
          onCloseModal={hideUserActions}
        />
        <TableModalPlayerRaiseAction
          tableId={tableId}
          visible={showUserActions && showUserRaiseAction}
          maxValue={userActions.raised && userActions.raised.max}
          minValue={userActions.raised && userActions.raised.min}
          duration={20}
          onRaisePress={hideUserActions}
          onCloseModal={hideRaiseSlider}
        />
      </View>
    )
  } else return <ActivityIndicator style={styles.Container} size="large" />
})
