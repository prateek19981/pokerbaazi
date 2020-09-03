import React, { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { Animated, Image, TouchableOpacity, View } from 'react-native'
import { useStores } from '@models'

import { useFocusEffect, useNavigation } from '@react-navigation/native'
import { AnimatedCircularProgress } from 'react-native-circular-progress'

import { AnimationDealCards } from './animations/animation-deal-cards/animation-deal-cards'
import { AnimationTiming } from './animations/animation-timing/animation-timing'
import { AnimationWinner } from './animations/animation-winner/animation-winner'
import { AnimationDealer } from './animations/animation-dealer/animation-dealer'
import { AnimationOpenCards } from './animations/animation-open-cards/animation-open-cards'
import { AnimatedPlayerImage } from './animations/animation-player-image/animation-player-image'
import { AnimatedPlayerBadge } from './animations/animation-player-badge/animation-player-badge'
import { AnimationMoveChips } from './animations/animation-move-chips/animation-move-chips'
import { colors, Icon } from '@theme'
import { images } from './table-game.images'
import { styles } from './table-game.styles'
import { AudioPlayer } from '@utils'
import { usePlayerPoints } from './import/use-player-points'
import { useDataEvents } from './import/use-data-events'
import { observer } from 'mobx-react-lite'

import { TableModalPlayerAction } from './../table-modal-player-action/table-modal-player-action'
import { TableModalPlayerRaiseAction } from './../table-modal-player-raise-action/table-modal-player-raise-action'

export interface GameTableProps {
  index: number
  tableId: string
  showHidePlayerDetails
  showHideBuyIn
}

// These are new modified events to use now

// const animationEvent = [
//   'showStaticBackCards',
//   'staticTableCards',
//   'tableChips',
//   'seatInfo',
//   'potInfo',
//   'showSpinner',
//   'gameInitData',
//   'totalPotInfo',
//   'collectTableChips',
//   'dealCards',
//   'stopSpinner',
//   'betChips',
//   'advancePlayerAction',
//   'lastUserTurnDetails',
//   'playerStateChange',
//   'resetGameTable',
//   'roundStop',
//   'showChatMessage',
//   'showSmiley',
//   'showRit',
//   'showStraddle',
//   'winnerBalance',
//   'winnerInfo',
//   'autoMuckCards',
//   'leaveSeat',
//   'revealCards',
//   'userJoinGame',
// ]

const animationEvent = [
  'seatInfo',
  'lastUserTurnDetails',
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
  // 'showBackCards',
  'leaveSeat',
  'showStaticBackCards',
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
  y: new Animated.Value(30),
}

export const TableGame: React.FunctionComponent<GameTableProps> = memo(
  observer(props => {
    const { index, tableId, showHidePlayerDetails, showHideBuyIn } = props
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
    const userId = store.userId

    const [isFocus, setFocus] = useState<boolean>(false)
    // ==================== DEMO
    useFocusEffect(() => {
      if (tableId) {
        store.setActiveGameTableInfo({ tableId: tableId.toString(), index: 0 })
      }
    })

    useEffect(() => {
      return navigation.addListener('focus', () => {
        setFocus(true)
        console.log('-====================focus')
      })
    }, [navigation])

    const seats = points.map(p => p.playerImage)
    const dealers = points.map(p => p.playerDealer)
    const playerCards = points.map(p => p.playerCards)

    const {
      dataEvents,
      refs,
      userActions,
      showUserActions,
      hideUserActions,
      showUserRaiseAction,
      showRaiseSlider,
      hideRaiseSlider,
    } = useDataEvents({ table, userId })

    useEffect(() => {
      return () => {
        if (store.isLoggedIn && table) {
          store.removeGameTableConnection(table.identifier)
        }
      }
    }, [])

    // ==================== Event

    const dealCards = ({ seatIndices, currentUserSeatId, numberOfCards, cards }) => {
      if (table) {
        const normalize = seatIndices.map(userPositionId => ({
          userPositionId,
          cards: (currentUserSeatId === userPositionId && cards) || Array(numberOfCards).fill('BK'),
        }))

        dealCardsRef.current && dealCardsRef.current.dealCards(0, normalize)
      }
    }
    const dealCardsOpen = cards => {
      if (!dealCardsRef.current) {
        return null
      }
      cards.forEach(({ seatId, cards }) => {
        dealCardsRef.current.openCards(0, seatId, cards)
      })
    }

    const dealCardsReset = () => {
      dealCardsRef.current && dealCardsRef.current.resetCards(0)
    }

    const dealCardsRemove = userPositionId => {
      dealCardsRef.current && dealCardsRef.current.removeCards(userPositionId)
    }

    const dealerShow = () => {
      dealerRef.current && dealerRef.current.show(0, table.dealerSeatId)
    }

    const showSpinner = ({ seatId, time }) => {
      timingRef.current && time && timingRef.current.showTiming(0, seatId, time)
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
          cards: winner.userCards,
        })
      })
      dealCardsOpen(openCards)
    }

    const lastUserTurnDetails = ({ currentUserActionInfo }) => {
      if (currentUserActionInfo.lastUserTurnAction === 'Fold') {
        dealCardsRemove(currentUserActionInfo.seatId)
      }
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

        // tableConnector.current.on('dealCards', dealCards)
        // tableConnector.current.on('showStaticBackCards', dealCards)
        // tableConnector.current.on('showCardsOnAvatar', dealCardsOpen)

        // tableConnector.current.on('lastUserTurnDetails', lastUserTurnDetails)

        // tableConnector.current.on('showSpinner', showSpinner)
        // tableConnector.current.on('stopShowSpinner', stopShowSpinner)

        // tableConnector.current.on('showWinning', showWinning)

        // tableConnector.current.on('showStaticChips', dealerShow)

        // tableConnector.current.on('resetGameTable', resetGameTableConfig)
      }
      return () => {
        if (table) {
          tableConnector.current.removeAllListeners()
        }
      }
    }, [tableId])

    const takeSeat = useCallback(
      seatId => {
        table.reserveSeat(seatId, true)
        showHideBuyIn(seatId, true)
      },
      [table],
    )

    // console.log('GameTable - RENDER', table && table.seatId)
    const winnerComponents = useMemo(
      () =>
        Array(3)
          .fill(0)
          .map((_, index) => (
            <AnimationWinner
              key={`animation-winner-${index}`}
              ref={ref => winnerRefs.current.push(ref)}
              userPositions={seats}
            />
          )),
      [],
    )

    const openPlayerDetails = useCallback(
      (seatId = 1) => {
        if (table.seatInfoDataList.length) {
          seatId = table.seatInfoDataList[0].seatId
          showHidePlayerDetails(tableId, seatId, table.seatId !== seatId)
        }
      },
      [table],
    )

    return isFocus ? (
      <View style={styles.Container}>
        <View style={styles.TableContainer}>
          <Image style={styles.TableBackground} source={images.Desk2} resizeMode={'contain'} />

          <Animated.View style={styles.Animations}>
            {winnerComponents}
            <AnimationOpenCards ref={refs.openCards} />
            {points.map(({ playerImage }, seatId) => (
              <AnimatedPlayerImage
                key={`image-${seatId}`}
                ref={ref => refs.playerImages.set(ref, seatId)}
                position={playerImage}
                onPress={() => takeSeat(seatId)}
              />
            ))}
            {points.map(({ playerBadge }, seatId) => (
              <AnimatedPlayerBadge
                key={`badge-${seatId}`}
                ref={ref => refs.playerBadges.set(ref, seatId)}
                position={playerBadge}
              />
            ))}
            <AnimationMoveChips
              ref={refs.moveChips}
              userPositions={points.map(({ playerChips }) => playerChips)}
              bankPosition={bankPosition}
            />
            <AnimationDealCards numberOfSeats={8} numberOfCards={2} userPositions={playerCards} ref={dealCardsRef} />
            <AnimationTiming ref={timingRef} userPositions={seats} />
            <AnimationDealer ref={dealerRef} dealPositions={dealers} />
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
    ) : null
  }),
)
