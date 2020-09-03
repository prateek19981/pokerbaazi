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
import { toJS } from 'mobx'

export interface GameTableProps {
  index: number
  showHidePlayerDetails
  showHideBuyIn
  onTableReady
}

//
// const cardTempList = [
//   { "cards": ["BK", "BK"], "userPositionId": 3 },
//   { "cards": ["BK", "BK"], "userPositionId": 4 },
//   { "cards": ["BK", "BK"], "userPositionId": 5 },
//   { "cards": ["BK", "BK"], "userPositionId": 6 },
//   { "cards": ["BK", "BK"], "userPositionId": 7 },
//   { "cards": ["BK", "BK"], "userPositionId": 1 },
//   { "cards": ["BK", "BK"], "userPositionId": 2 },
//   { "cards": ["BK", "BK"], "userPositionId": 0 },
// ]
const animationEvent = [
  'showStaticBackCards',
  'staticTableCards',
  'tableChips',
  'seatInfo',
  'potInfo',
  'showSpinner',
  'gameInitData',
  'totalPotInfo',
  'collectTableChips',
  'dealCards',
  'stopSpinner',
  'betChips',
  'advancePlayerAction',
  'lastUserTurnDetails',
  'playerStateChange',
  'resetGameTable',
  'roundStop',
  'showChatMessage',
  'showSmiley',
  'showRit',
  'showStraddle',
  'winnerBalance',
  'winnerInfo',
  'autoMuckCards',
  'leaveSeat',
  'revealCards',
  'userJoinGame',
]

const bankPosition = {
  x: new Animated.Value(0),
  y: new Animated.Value(30),
}

export const TableGame: React.FunctionComponent<GameTableProps> = memo(
  observer(props => {
    const { index, showHidePlayerDetails, showHideBuyIn } = props
    const store = useStores()
    const navigation = useNavigation()
    const numberOfSeats = 8 // TODO: Substitute this value with the actual number of seats
    const [points, shiftSeats, testPoints] = usePlayerPoints(numberOfSeats, 500)
    const [honourProgress, setHonourProgress] = useState<number>(75)
    const honourPreProgress = useRef(75).current

    const tableConnector = useRef(null)
    const tableId = index <= store.OpenGameTables.tableIds.length - 1 && store.OpenGameTables.tableIds[index]
    const table = store.OpenGameTables.GameTables.get(tableId)
    const dealCardsRef = useRef(null)
    const timingRef = useRef(null)
    const winnerRefs = useRef([])
    const dealerRef = useRef(null)
    const userId = store.userId

    // ==================== DEMO
    useFocusEffect(() => {
      tableId && store.OpenGameTables.setActiveGameTableInfo({ tableId: tableId.toString(), tableIndex: index })
    })

    const seats = points.playerImage
    const dealers = points.playerDealer
    const playerCards = points.playerCards
    const playerChips = points.playerChips
    const playerBadge = points.playerBadge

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
      // return () => {
      // if (store.isLoggedIn && table) {
      // console.log('table.identifier')
      //     store.removeGameTableConnection(table.identifier)
      //   }
      // }
      // dealCardsRef.current && dealCardsRef.current.dealCards(0, cardTempList)
    }, [])

    // ==================== Event

    const dealCards = (data) => {
      const { seatIndices, currentUserSeatId, numberOfCards, cards } = data
      if (table) {
        if (table.isVisible) {
          const normalize = seatIndices.map(userPositionId => ({
            userPositionId,
            cards: (currentUserSeatId === userPositionId && cards) || Array(numberOfCards).fill('BK'),
          }))

          dealCardsRef.current && dealCardsRef.current.dealCards(0, normalize)
        } else {
          table.addEventToQueue('dealCards', new Date().getTime(), data)
        }
      }
    }
    const dealCardsOpen = cards => {
      if (table) {
        if (table.isVisible) {
          if (dealCardsRef.current) {
            cards.forEach(({ seatId, cards }) => {
              dealCardsRef.current.openCards(0, seatId, cards)
            })
          }
        } else {
          table.addEventToQueue('showCardsOnAvatar', new Date().getTime(), cards)
        }
      }
    }

    const dealCardsReset = () => {
      dealCardsRef.current && dealCardsRef.current.resetCards(0)
    }

    const dealCardsRemove = userPositionId => {
      dealCardsRef.current && dealCardsRef.current.removeCards(userPositionId)
    }

    const dealerShow = () => {
      if (table) {
        if (table.isVisible) {
          dealerRef.current && dealerRef.current.show(0, table.dealerSeatId)
        } else {
          table.addEventToQueue('showStaticChips', new Date().getTime())
        }
      }
    }

    const showSpinner = (data) => {
      const { seatId, time } = data
      if (table) {
        if (table.isVisible) {
          timingRef.current && time && timingRef.current.showTiming(0, seatId, time)
        } else {
          table.addEventToQueue('showSpinner', new Date().getTime(), data)
        }
      }
    }
    const stopShowSpinner = () => {
      if (table) {
        if (table.isVisible) {
          timingRef.current && timingRef.current.abort()
        } else {
          table.addEventToQueue('stopShowSpinner', new Date().getTime())
        }
      }
    }

    const showWinning = (data) => {
      const { winnerInfo } = data
      if (table) {
        if (table.isVisible) {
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
        } else {
          table.addEventToQueue('showWinning', new Date().getTime(), data)
        }
      }
    }

    const lastUserTurnDetails = (data) => {
      const { currentUserActionInfo } = data
      if (table) {
        if (table.isVisible) {
          if (currentUserActionInfo.lastUserTurnAction === 'Fold') {
            dealCardsRemove(currentUserActionInfo.seatId)
          }
        } else {
          table.addEventToQueue('lastUserTurnDetails', new Date().getTime(), data)
        }
      }
    }

    const resetGameTableConfig = () => {
      if (table) {
        if (table.isVisible) {
          dealCardsReset()
        } else {
          table.addEventToQueue('resetGameTable', new Date().getTime())
        }
      }
    }

    useEffect(() => {
      if (table) {
        tableConnector.current = table.tableConnector
        // animationEvent.forEach(event => {
        //   tableConnector.current.on(event, data => {
        //     console.log('Event:', event, JSON.stringify(data))
        //   })
        // })
        // dataEvents.forEach(event => {
        //   tableConnector.current.on(event.eventName, event.handler)
        // })

        tableConnector.current.on('dealCards', dealCards)
        tableConnector.current.on('showStaticBackCards', dealCards)
        tableConnector.current.on('showCardsOnAvatar', dealCardsOpen)
        tableConnector.current.on('lastUserTurnDetails', lastUserTurnDetails)
        tableConnector.current.on('showSpinner', showSpinner)
        tableConnector.current.on('stopShowSpinner', stopShowSpinner)
        tableConnector.current.on('showWinning', showWinning)
        tableConnector.current.on('showStaticChips', dealerShow)
        tableConnector.current.on('resetGameTable', resetGameTableConfig)
      }

      return () => {
        tableConnector.current && tableConnector.current.removeAllListeners()
      }
    }, [tableId])

    const takeSeat = seatId => {
      store.OpenGameTables.GameTableModal.setShowBuyIn({
        tableId: store.OpenGameTables.activeGameTableInfo.tableId,
        isVisible: true,
        seatId,
      })
    }

    const openPlayerNotesModal = seatId => {
      store.OpenGameTables.GameTableModal.setShowOpponentModal({
        tableId: store.OpenGameTables.activeGameTableInfo.tableId,
        isVisible: true,
        seatId,
        isOpponent: seatId === table.seatId,
      })
    }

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
      seatId => {
        if (table.seatInfoDataList.length) {
          seatId = table.seatInfoDataList[0].seatId
          showHidePlayerDetails(tableId, seatId, table.seatId !== seatId)
        }
      },
      [table],
    )

    return (
      <View style={styles.Container}>
        <View style={styles.TableContainer}>
          <Image style={styles.TableBackground} source={images.Desk2} resizeMode={'contain'} />

          <Animated.View style={styles.Animations}>
            {/* {winnerComponents}
            <AnimationOpenCards ref={refs.openCards}/>
            {seats.map((playerImage, seatId) => (
              <AnimatedPlayerImage
                key={`image-${seatId}`}
                ref={ref => refs.playerImages.set(ref, seatId)}
                position={playerImage}
                onPress={() => takeSeat(seatId)}
              />
            ))}
            {playerBadge.map((badge, seatId) => (
              <AnimatedPlayerBadge
                key={`badge-${seatId}`}
                ref={ref => refs.playerBadges.set(ref, seatId)}
                position={badge}
              />
            ))}
            <AnimationMoveChips
              ref={refs.moveChips}
              userPositions={playerChips}
              bankPosition={bankPosition}
            />
            <AnimationDealCards numberOfSeats={numberOfSeats}
              numberOfCards={2}
              userPositions={playerCards}
              ref={dealCardsRef}/>
            <AnimationTiming ref={timingRef} userPositions={seats}/>
            <AnimationDealer ref={dealerRef} dealPositions={dealers}/> */}
          </Animated.View>

          {/* <AnimatedCircularProgress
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
          </AnimatedCircularProgress> */}

          <TouchableOpacity style={styles.ButtonHand} onPress={() => AudioPlayer.playSound('win')}>
            <Icon name={'table-hands'} size={26} color={colors.palette.whiteFF} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.ButtonChat} onPress={() => {}}>
            <Icon name={'table-chat'} size={26} color={colors.palette.whiteFF} />
          </TouchableOpacity>
          {/* {testPoints()} */}
        </View>
        {/* <TableModalPlayerAction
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
        /> */}
      </View>
    )
  }),
)
