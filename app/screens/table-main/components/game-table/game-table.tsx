import React, { useCallback, useMemo, useEffect, useRef, useState } from 'react'
import { Animated, Easing, Image, TouchableOpacity, View } from 'react-native'
import { useStores } from '@models'
import { useNavigation, useFocusEffect } from '@react-navigation/native'
import { AnimationDealCards } from '../animation-deal-cards/animation-deal-cards'
import { AnimationTiming } from '../animation-timing/animation-timing'
import { AnimationWinner } from '../animation-winner/animation-winner'
import { AnimationDealer } from '../animation-dealer/animation-dealer'
import { AnimatedCircularProgress } from 'react-native-circular-progress'
import { AnimationOpenCards } from '../animation-open-cards/animation-open-cards'
import { AnimatedPlayerImage } from '../animation-player-image/animation-player-image'
import { AnimatedPlayerBadge } from '../animation-player-badge/animation-player-badge'
import { AnimationMoveChips } from '../animation-move-chips/animation-move-chips'
import { colors, Icon } from '@theme'
import { images } from './game-table.images'
import { styles } from './game-table.styles'
import { observer } from 'mobx-react-lite'
import { TableModalPlayerAction, TableModalPlayerRaiseAction } from '@screens'
import { Button } from 'react-native-elements'
import { LobbyReconnectingLoader } from '@components'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Device, AudioPlayer } from '@utils'
import { usePlayerPoints } from './import/use-player-points'
import { useDataEvents } from './import/use-data-events'

export interface GameTableProps {
  index: number
  tableId: string
  showHidePlayerDetails
  showHideThemeSettings
  showHideTableSettings
  showHideGameStats
  showHideTopup
  showHideBuyIn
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

const bankPosition = {
  x: new Animated.Value(0),
  y: new Animated.Value(-90),
}

export const GameTable: React.FunctionComponent<GameTableProps> = props => {
  const {
    index,
    tableId,
    showHidePlayerDetails,
    showHideThemeSettings,
    showHideTableSettings,
    showHideGameStats,
    showHideTopup,
    showHideBuyIn,
  } = props
  const store = useStores()
  const navigation = useNavigation()
  const points = usePlayerPoints(8) // TODO: Substitute this value with the actual number of seats

  const [honourProgress, setHonourProgress] = useState<number>(75)
  const honourPreProgress = useRef(75).current

  const tableConnector = useRef(null)
  const table = store.GameTables.get(tableId)

  const dealCardsRef = useRef(null)
  const timingRef = useRef(null)
  const winnerRefs = useRef([])
  const dealerRef = useRef(null)
  // ==================== DEMO

  useFocusEffect(() => {
    if (tableId) {
      store.setActiveGameTableId(tableId.toString())
    }
  })

  const seats = points.map(p => p.playerImage)
  const dealers = points.map(p => p.playerDealer)
  const playerCards = points.map(({ playerCards }) => playerCards)

  const {
    dataEvents,
    refs,
    userActions,
    showUserActions,
    hideUserActions,
    showUserRaiseAction,
    showRaiseSlider,
    hideRaiseSlider
  } = useDataEvents({ table })

  useEffect(() => {
    return () => {
      if (store.isLoggedIn && table) {
        store.removeGameTableConnection(table.identifier)
      }
    }
  }, [])

  // ==================== Event

  const dealCards = ({ seatIndices, numberOfCards }) => {
    const cards = seatIndices.map(
      (userPositionId) => ({
        userPositionId,
        cards: Array(numberOfCards).fill('BK')
      })
    )
    dealCardsRef.current &&
    dealCardsRef.current.dealCards(0, cards)
  }
  const dealCardsOpen = (cards) => {
    if (!dealCardsRef.current) {
      return null
    }
    cards.forEach(({ seatId, cards }) => {
      dealCardsRef.current.openCards(0, seatId, cards)
    })
  }
  const dealCardsReset = () => {
    dealCardsRef.current &&
    dealCardsRef.current.resetCards(0)
  }
  const removeBackCards = ({ seatId }) => {
    dealCardsRef.current &&
    dealCardsRef.current.removeCards(seatId)
  }

  const dealerShow = () => {
    dealerRef.current && dealerRef.current.show(0, table.dealerSeatId)
  }
  const dealerHide = (time) => {
    dealerRef.current && dealerRef.current.hide(time)
  }
  const dealerMove = (time, dealPositionId) => {
    dealerRef.current && dealerRef.current.move(time, dealPositionId)
  }

  // Error Event: showSpinner {"seatId":"3","timerName":"TurnTime","time":1}
  const showSpinner = ({ seatId, time }) => {
    timingRef.current && timingRef.current.showTiming(0, seatId, time || 10)
  }
  const stopShowSpinner = () => {
    timingRef.current && timingRef.current.abort()
  }
  const showWinning = ({ winnerInfo }) => {
    const openCards = []
    winnerInfo.forEach(winner => {
      winnerRefs.current[winner.seatId] &&
      winnerRefs.current[winner.seatId].startWinnerAnimation(0, winner.seatId, winner.amount)
      openCards.push({
        seatId: winner.seatId,
        cards: winner.userCards
      })
    })
    dealCardsOpen(openCards)
  }

  const resetGameTableConfig = () => {
    dealCardsReset()
  }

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

      tableConnector.current.on('dealCards', dealCards)
      tableConnector.current.on('showBackCards', dealCards)
      tableConnector.current.on('showCardsOnAvatar', dealCardsOpen)
      tableConnector.current.on('removeBackCards', removeBackCards)

      tableConnector.current.on('showSpinner', showSpinner)
      tableConnector.current.on('stopShowSpinner', stopShowSpinner)

      tableConnector.current.on('showWinning', showWinning)

      tableConnector.current.on('showStaticChips', dealerShow)

      tableConnector.current.on('resetGameTableConfig', resetGameTableConfig)
    }
  }, [tableId])

  const takeSeat = useCallback(
    seatId => {
      seatId = 1
      table.reserveSeat(seatId, true)
      showHideBuyIn(tableId, seatId, true)
    },
    [table],
  )

  // console.log('GameTable - RENDER', table && table.seatId)
  const winnerComponents = useMemo(() => Array(8).fill(0).map(
    (_, index) => (<AnimationWinner
      key={`animation-winner-${index}`}
      ref={ref => winnerRefs.current.push(ref)}
      userPositions={seats}
    />)
  ), [])

  const openPlayerDetails = useCallback(
    (seatId = 1) => {
      if (table.seatInfoDataList.length) {
        seatId = table.seatInfoDataList[0].seatId
        showHidePlayerDetails(tableId, seatId, table.seatId !== seatId)
      }
    },
    [table],
  )
  const openThemeSettings = useRef(() => {
    showHideThemeSettings(true)
  }).current

  const openTableSettings = useRef(() => {
    showHideTableSettings(true)
  }).current

  const openGameStats = useRef(() => {
    showHideGameStats(tableId, true)
  }).current

  const openTopup = useCallback(() => {
    table.getUserTopUpAvailability(table.seatId)
    showHideTopup(tableId, true)
  }, [table])

  const renderTempButtons = () => {
    const buttonStyle = { width: 110, marginVertical: 5, padding: 0 }
    return (
      <View
        style={{
          alignItems: 'center',
          position: 'absolute',
          bottom: 100,
          left: 0,
          right: 0,
          marginHorizontal: 50,
        }}
      >
        {table && table.seatId === -1 ? (
          <Button title={'Take Seat'} onPress={() => takeSeat(1)} style={buttonStyle} />
        ) : (
          <Button title={'Top Up'} onPress={openTopup} style={buttonStyle} />
        )}
        {/* <Button title={'Opponent'} onPress={openPlayerDetails} style={buttonStyle} /> */}
        {/* <Button title={'Theme'} onPress={openThemeSettings} style={buttonStyle} /> */}
        {/* <Button title={'Table Settings'} onPress={openTableSettings} style={buttonStyle} /> */}
        {/* <Button title={'Game Stats'} onPress={openGameStats} style={buttonStyle} /> */}
      </View>
    )
  }
  return (
    <View style={styles.Container}>
      <View style={styles.TableContainer}>
        <Image style={styles.TableBackground} source={images.Desk2} resizeMode={'contain'} />

        <Animated.View style={styles.Animations}>

          <Animated.View style={styles.Point}/>

          {points.map((p, i) => (<Animated.View key={`key-${i}`} style={[styles.Point, { transform: [{ translateX: p.playerDealer.x }, { translateY: p.playerDealer.y }] }] }/>))}

          <AnimationOpenCards ref={refs.openCards} />

          {points.map(({ playerImage, playerBadge }, index) => (
            <>
              <AnimatedPlayerImage
                key={`image-${index}`}
                ref={(ref => refs.playerImages.set(ref, index))}
                position={playerImage}
                onPress={() => takeSeat(index)}
              />
              <AnimatedPlayerBadge
                key={`badge-${index}`}
                ref={(ref => refs.playerBadges.set(ref, index))}
                position={playerBadge}
              />
            </>
          ))}
          <AnimationMoveChips
            ref={refs.moveChips}
            userPositions={points.map(({ playerBadge }) => ({
              x: Animated.multiply(playerBadge.x, 0.8),
              y: Animated.multiply(playerBadge.y, 0.8)
            }))}
            bankPosition={bankPosition}
          />

          <AnimationDealCards
            numberOfSeats={8}
            numberOfCards={2}
            userPositions={playerCards}
            ref={dealCardsRef}
          />
          <AnimationTiming
            ref={timingRef}
            userPositions={seats}
          />
          {winnerComponents}
          <AnimationDealer
            ref={dealerRef}
            dealPositions={dealers}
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
          {() => <images.StarIcon style={styles.StarImage} />}
        </AnimatedCircularProgress>

        <TouchableOpacity style={styles.ButtonHand} onPress={() => AudioPlayer.playSound('win')}>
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
