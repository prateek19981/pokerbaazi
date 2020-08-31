import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Image, TouchableOpacity, View } from 'react-native'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { colors, Icon } from '@theme'
import { images } from './game-table.images'
import { styles } from './game-table.styles'
import { observer } from 'mobx-react-lite'
import { TableModalPlayerAction, TableModalPlayerRaiseAction } from '@screens'
import { Button } from 'react-native-elements'
import { LobbyReconnectingLoader } from '@components'
import { SafeAreaView } from 'react-native-safe-area-context'

export interface GameTableProps {
  index: number
  tableId: string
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

export const GameTable: React.FunctionComponent<GameTableProps> = props => {
  const { index, tableId } = props
  const store = useStores()
  const tableModals = store.GameTableModalStore
  const navigation = useNavigation()

  const [showUserActions, setShowUserActions] = useState<boolean>(false)
  const [showUserRaiseAction, setShowUserRaiseAction] = useState<boolean>(false)
  const [honourProgress, setHonourProgress] = useState<number>(75)
  const honourPreProgress = useRef(75).current

  const userActions = useRef<UserActions>({}).current
  const tableConnector = useRef(null)
  const table = store.GameTables.get(tableId)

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
    return () => {
      if (store.isLoggedIn && table) {
        store.removeGameTableConnection(table.identifier)
      }
    }
  }, [])

  useEffect(() => {
    if (table) {
      tableConnector.current = table.tableConnector
      animationEvent.forEach(event => {
        tableConnector.current.on(event, data => {
          console.log('Event:', event, JSON.stringify(data))
        })
      })
      dataEvents.forEach(event => {
        tableConnector.current.on(event.eventName, event.handler)
      })
    }
  }, [tableId])

  const takeSeat = async seatId => {
    seatId = 1
    table.reserveSeat(seatId, true)
    tableModals.setShowBuyIn({ tableId, seatId, isVisible: true })
  }

  // console.log('GameTable - RENDER', table && table.seatId)
  const openPlayerDetails = useCallback(
    (seatId = 1) => {
      if (table.seatInfoDataList.length) {
        seatId = table.seatInfoDataList[0].seatId
        tableModals.setShowOpponentModal({ tableId, seatId, isOpponent: table.seatId !== seatId })
      }
    },
    [table],
  )
  const openThemeSettings = useRef(() => {
    tableModals.setShowThemeSettings(true)
  }).current

  const openTableSettings = useRef(() => {
    tableModals.setShowTableSettings(true)
  }).current

  const openGameStats = useRef(() => {
    tableModals.setShowGameStats({ tableId, isVisible: true })
  }).current

  const openTopup = useRef(() => {
    tableModals.setShowTopup({ tableId, isVisible: true })
  }).current

  const openBuyIn = useRef(() => {
    tableModals.setShowBuyIn({ tableId, seatId: 1, isVisible: true })
  }).current

  const renderTempButtons = () => {
    const buttonStyle = { width: 110, marginVertical: 5, padding: 0 }
    return (
      <View
        style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-evenly',
          position: 'absolute',
          bottom: 200,
          marginHorizontal: 50,
        }}
      >
        <Button
          title={'Take Seat'}
          onPress={() => {
            takeSeat(1).catch(error => console.log('Error while seating', error))
          }}
          style={buttonStyle}
        />
        <Button title={'Opponent'} onPress={openPlayerDetails} style={buttonStyle} />
        <Button title={'Theme'} onPress={openThemeSettings} style={buttonStyle} />
        <Button title={'Table Settings'} onPress={openTableSettings} style={buttonStyle} />
        <Button title={'Game Stats'} onPress={openGameStats} style={buttonStyle} />
        <Button title={'Top Up'} onPress={openTopup} style={buttonStyle} />
        <Button title={'Buy In'} onPress={openBuyIn} style={buttonStyle} />
      </View>
    )
  }
  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk2} resizeMode={'contain'} />

        <AnimatedCircularProgress
          style={styles.StarHonors}
          rotation={0}
          size={40}
          width={2}
          fill={65}
          prefill={65}
          tintColor={colors.palette.yellowPC}
          backgroundColor={colors.palette.black1A}
        >
          {() => <images.StarIcon style={styles.StarImage} />}
        </AnimatedCircularProgress>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => {}}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
        </TouchableOpacity>
      </View>

      {renderTempButtons()}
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
}
