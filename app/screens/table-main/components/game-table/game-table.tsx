import React, { useEffect, useRef, useState } from 'react'
import { Animated, Easing, Image, TouchableOpacity, View } from 'react-native'
import { useStores } from '@models'
import { useNavigation } from '@react-navigation/native'
import { TableModalPlayerAction } from './../../../table-modal-player-action/table-modal-player-action'
import { TableModalPlayerRaiseAction } from './../../../table-modal-player-raise-action/table-modal-player-raise-action'
import { AnimationDealCards } from '../animation-deal-cards/animation-deal-cards'
import { AnimationTiming } from '../animation-timing/animation-timing'
import { AnimationWinner } from '../animation-winner/animation-winner'
import { AnimationDealer } from '../animation-dealer/animation-dealer'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { colors, Icon } from '@theme'
import { images } from './game-table.images'
import { styles } from './game-table.styles'
import { Device, AudioPlayer } from '@utils'
import { getEllipsePoints } from './import/ellipse'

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

const { points, layout } = getEllipsePoints(145, 140, 150, 140, 200, Device.tableHeight / 600)
const inputRange = new Array(points.length).fill(0).map((v, i) => i)

const preloadSounds = async () => {
  await AudioPlayer.loadSounds({
    flop: require('./assets/sound-flop.mp3'),
    turn: require('./assets/sound-turn.mp3'),
    river: require('./assets/sound-river.mp3'),
    win: require('./assets/sound-win.mp3'),
  })
}

preloadSounds()
  .then(() => {})
  .catch(() => {})

interface UserActions {
  callAmount?: number
  check?: boolean
  fold?: boolean
  raised?: { max: number; min: number }
}

export const GameTable: React.FunctionComponent<GameTableProps> = props => {
  const { index, tableId } = props
  const store = useStores()
  const navigation = useNavigation()

  const [showUserActions, setShowUserActions] = useState<boolean>(false)
  const [showUserRaiseAction, setShowUserRaiseAction] = useState<boolean>(false)
  const [honourProgress, setHonourProgress] = useState<number>(75)
  const honourPreProgress = useRef(75).current

  const userActions = useRef<UserActions>({}).current
  const tableConnector = useRef(null)

  const dealCardsRef = useRef(null)
  const timingRef = useRef(null)
  const winnerRefs = useRef([])
  const dealerRef = useRef(null)

  let table = useRef(null).current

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

  // ==================== DEMO
  const seats = [
    { x: new Animated.Value(122), y: new Animated.Value(135) },
    { x: new Animated.Value(-27), y: new Animated.Value(210) },
    { x: new Animated.Value(-118), y: new Animated.Value(135) },
    { x: new Animated.Value(-118), y: new Animated.Value(10) },
    { x: new Animated.Value(-118), y: new Animated.Value(-148) },
    { x: new Animated.Value(30), y: new Animated.Value(-253) },
    { x: new Animated.Value(122), y: new Animated.Value(-148) },
    { x: new Animated.Value(122), y: new Animated.Value(10) },
  ]
  const dealCards = [
    { userPositionId: 5, cards: ['BK', 'BK'] },
    { userPositionId: 7, cards: ['BK', 'BK'] },
    { userPositionId: 2, cards: ['BK', 'BK'] },
    { userPositionId: 3, cards: ['3S', '3S'] },
    // { userPositionId: 8, cards: ['BK', 'BK'] },
    { userPositionId: 4, cards: ['BK', 'BK'] },
    { userPositionId: 1, cards: ['BK', 'BK'] }
  ]

  useEffect(() => {
    timingRef.current.showTiming(3000, 0, 12)
    dealCardsRef.current.dealCards(0, dealCards)
    winnerRefs.current.forEach((item) => {
      if (item) item.startWinnerAnimation(0, 1, 100)
    })
    dealerRef.current.show(0, 7)
  }, [])
  // ==================== END DEMO

  useEffect(() => {
    return () => {
      if (store.isLoggedIn && table) {
        store.removeGameTableConnection(table.identifier)
      }
    }
  }, [])

  useEffect(() => {
    table = store.GameTables.get(tableId)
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

  const takeSeat = async seatIndex => {
    await table.reserveSeat(seatIndex, true)

    if (table.isReserved) {
      await table.joinGame(seatIndex, table.minBuyIn, false)
    }
  }

  // console.log('GameTable - RENDER', table && table.seatId)

  return (
    <View style={styles.Container}>

      <View style={styles.TableContainer}>

        <Image style={styles.TableBackground} source={images.Desk2} resizeMode={'contain'}/>

        <Animated.View style={styles.Animations}>
          <Animated.View style={styles.Point}/>
          <AnimationDealCards
            numberOfSeats={8}
            numberOfCards={2}
            userPositions={seats}
            ref={dealCardsRef}
          />
          <AnimationTiming
            ref={timingRef}
            userPositions={seats}
          />
          <AnimationWinner
            key={`animation-1`}
            ref={ref => winnerRefs.current.push(ref)}
            userPositions={seats}
          />
          <AnimationDealer
            ref={dealerRef}
            dealPositions={seats}
          />
        </Animated.View>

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
          {() => <images.StarIcon style={styles.StarImage}/>}
        </AnimatedCircularProgress>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => AudioPlayer.playSound('win')}>
          <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

        <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
          <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF}/>
        </TouchableOpacity>

      </View>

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
