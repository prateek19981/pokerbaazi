import { SEAT_SHIFT_PROGRESS, TOURNEY_MESSAGES } from '@constants'
import React, { useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View } from 'react-native'

import { CustomButton } from '@components'

import { PokerTableType } from '@models'
import { DATE_FORMAT, formatDate, Logger } from '@services'
import { colors } from '@theme'
import { Device } from '@utils'

import { PlayerPoints, SeatShiftAnimationType } from './use-game-points'
import { ITourneyBreakData, TourneyMessageInterface } from '@baazi-games/connector-services'

const styles = StyleSheet.create({

  TestContainer: {
    position: 'absolute',
    bottom: 40 * Device.tableScale,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1001,
    left: 0,
    right: 0
  },

  TestButton: {
    alignItems: 'center',
    height: 17 * Device.tableScale,
    marginVertical: 5 * Device.tableScale,
    marginHorizontal: 5 * Device.tableScale,
    paddingHorizontal: 5 * Device.tableScale,
    paddingVertical: 0,
    backgroundColor: colors.palette.blue77,
    opacity: 0.8
  },

  TestButtonTitle: {
    fontSize: 12,
    textAlign: 'center'
  }

  // Point: {
  //   zIndex: 100,
  //   position: 'absolute',
  //   width: 16 * Device.tableScale,
  //   height: 16 * Device.tableScale,
  //   borderRadius: 16 * Device.tableScale,
  //   marginLeft: -8 * Device.tableScale + Device.tableWidth / 2,
  //   marginTop: -8 * Device.tableScale + Device.tableHeight / 2,
  //   backgroundColor: colors.palette.red,
  //   alignItems: 'center'
  // },

  // Perimeter: {
  //   position: 'absolute',
  //   height: 4,
  //   width: 4
  // },

  // PointLabel: {
  //   lineHeight: 16,
  //   fontSize: 12,
  //   textAlign: 'center'
  // }

})

// const TestMovingPoints = (props: { points: readonly AnimatedPoint[] | readonly FloatingPoint[]; color: string }) => {

//   const result: any[] = []

//   for (let i = 0; i < props.points.length; i++) {

//     const point = props.points[i]
//     const label = i

//     const params = point.params
//     const seatShiftTimeline = point.seatShiftTimeline

//     const style = useAnimatedStyle(() => {
//       const coords = getPointCoordinates(params.value, seatShiftTimeline)

//       return {
//         backgroundColor: props.color,
//         transform: [
//           { translateX: coords.translateX },
//           { translateY: coords.translateY }
//         ]
//       }
//     })

//     result.push(
//       <Animated.View style={[styles.Point, style]} key={`point-${props.color}-${label}`}>
//         <CustomFastText style={styles.PointLabel}>{label}</CustomFastText>
//       </Animated.View>
//     )
//   }

//   return <>{result}</>

// }

// const TestPerimeter = (props: { points; layoutType: LayoutType; color: string }) => props.points.tableConfig[props.layoutType].points.map((point, index) => (
//   <Animated.View
//     key={`${index}`}
//     style={[
//       styles.Perimeter,
//       {
//         backgroundColor: props.color,
//         transform: [
//           { translateX: point.x },
//           { translateY: point.y }
//         ]
//       }]}
//   />
// ))

export const useGameTests = (points: PlayerPoints, blocks, modals, table?: PokerTableType) => {

  const seatId = useRef(0)
  // const store = useStores()

  const getNextShiftedSeatId = useCallback(() => {
    const allIds = Array(points.numberOfSeats)
      .fill(0).map((v, i) => i)
      .filter(item => item !== seatId.current)
    const randomIndex = Math.round(Math.random() * (allIds.length - 1))
    seatId.current = allIds[randomIndex]
    return seatId.current
  }, [])

  const shiftSeats = useCallback(async (type?: SeatShiftAnimationType) => {
    try {
      table && table?.setShiftSeats(SEAT_SHIFT_PROGRESS.IN_PROGRESS)

      await Promise.all([
        blocks.dealCards?.current?.hidePercentage()
      ].concat(
        blocks.emoji?.current?.getAll().map(emoji => emoji?.hide?.())
      ).concat(
        blocks.chatBubble.current?.getAll().map(bubble => bubble?.hide?.())
      ))

      await points.shiftSeats(getNextShiftedSeatId(), type)

      table && table?.setShiftSeats(SEAT_SHIFT_PROGRESS.COMPLETED)

    } catch (err) {
      Logger.error(`Shift Seats: ${JSON.stringify({ err })}`, err)
    }
  }, [table])

  const handleTestShiftSeats = useCallback((type?: SeatShiftAnimationType) => () => shiftSeats(type), [])

  const openCards = () => {
    // blocks.openCards.current.reset(true)
    blocks.openCards.current.open(true, ['5D', '9H', 'QS'], 'classic', 'classic')
    blocks.openCards.current.open(true, ['5D', '9H', 'QS', '4C'], 'classic', 'classic')
    blocks.openCards.current.open(true, ['5D', '9H', 'QS', '4C', '8H'], 'classic', 'classic')
    blocks.openCards.current.reset(false)
    blocks.openCards.current.open(false, ['2D', 'KH', 'KS', '9C'], 'classic', 'classic')
  }

  const dealCards = async () => {
    await blocks.dealCards?.current?.reset(false)
    const userSeats1 = {
      userSeats: [
        {
          seatId: 5,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        }, {
          seatId: 4,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        }, {
          seatId: 3,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        },
        {
          seatId: 2,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        },
        {
          seatId: 1,
          userId: 10720,
          avatarId: 24,
          username: 'user720',
          stake: 9,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'sb',
          cards: ['CB', 'CB']
        },
        {
          seatId: 0,
          userId: 10785,
          avatarId: 24,
          username: 'user785',
          stake: 8,
          level: '',
          device: 'Mobile',
          location: 'Goa',
          state: 'bb',
          cards: ['5S', '2C']
        }
      ],
      userCards: ['5S', '2C'],
      userSeatId: 0,
      timestamp: 1675846701010
    }

    const userSeats = {
      userSeats: [
        {
          seatId: 5,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['4H', '4S']
        }, {
          seatId: 4,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        }, {
          seatId: 3,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        },
        {
          seatId: 2,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        },
        {
          seatId: 1,
          userId: 10720,
          avatarId: 24,
          username: 'user720',
          stake: 9,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'sb',
          cards: ['CB', 'CB']
        },
        {
          seatId: 0,
          userId: 10785,
          avatarId: 24,
          username: 'user785',
          stake: 8,
          level: '',
          device: 'Mobile',
          location: 'Goa',
          state: 'bb',
          cards: ['9D', 'JH']
        }
      ],
      userCards: ['9D', 'JH'],
      userSeatId: 0,
      timestamp: 1675846701010
    }
    await blocks.dealCards?.current?.dealCards(false, userSeats.userSeats, 0, 'classic')
    await blocks.dealCards?.current?.openCards(false, userSeats.userSeats, 0, 'classic')
    // Promise.all([blocks.dealCards?.current?.reset(false)])
    //
    // await blocks.dealCards?.current?.dealCards(false, userSeats.userSeats, 0, 'classic')
    // await blocks.dealCards?.current?.openCards(false, userSeats.userSeats, 0, 'classic')
    // Promise.all([blocks.dealCards?.current?.reset(false)])

    await blocks.dealCards?.current?.dealCards(false, userSeats1.userSeats, 0, 'classic')
    await blocks.dealCards?.current?.openCards(false, userSeats1.userSeats, 0, 'classic')

  }

  const showCards = async () => {
    const userSeats1 = {
      userSeats: [
        {
          seatId: 5,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', '4S']
        }, {
          seatId: 4,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        }, {
          seatId: 3,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        },
        {
          seatId: 2,
          userId: 10709,
          avatarId: 8,
          username: 'user709',
          stake: 10,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'none',
          cards: ['CB', 'CB']
        },
        {
          seatId: 1,
          userId: 10720,
          avatarId: 24,
          username: 'user720',
          stake: 9,
          level: '',
          device: 'Mobile',
          location: '',
          state: 'sb',
          cards: ['CB', 'CB']
        },
        {
          seatId: 0,
          userId: 10785,
          avatarId: 24,
          username: 'user785',
          stake: 8,
          level: '',
          device: 'Mobile',
          location: 'Goa',
          state: 'bb',
          cards: ['2C']
        }
      ],
      userCards: ['2C'],
      userSeatId: 0,
      timestamp: 1675846701010
    }
    await blocks.dealCards?.current?.dealCards(false, userSeats1.userSeats, 0, 'classic')
    await blocks.dealCards?.current?.openCards(false, userSeats1.userSeats, 0, 'classic')
  }

  // const showSplashSharedAmount = (): void => {
  //   table?.c?.fireAnimationEvent('table-test-shared-amount', { amount: 260 })
  // }

  const showPlayersLeft = (): void => {
    table?.c?.fireAnimationEvent('table-players-left-show', { playersLeft: 4 })
    const freeSeat = { seatId: 0, gameHandId: null, userWasSeated: true, timestamp: 0, showEliminationAnimation: true, playersLeft: 4 }
    table?.c?.fireAnimationEvent('table-player-hide', freeSeat)
    // const freeSeat1 = { seatId: 1, gameHandId: null, userWasSeated: true, timestamp: 0, showEliminationAnimation: true, playersLeft: 4 }
    // table?.c?.fireAnimationEvent('table-player-hide', freeSeat1)
    // const freeSeat2 = { seatId: 2, gameHandId: null, userWasSeated: true, timestamp: 0, showEliminationAnimation: true, playersLeft: 4 }
    // table?.c?.fireAnimationEvent('table-player-hide', freeSeat2)
    // const freeSeat3 = { seatId: 3, gameHandId: null, userWasSeated: true, timestamp: 0, showEliminationAnimation: true, playersLeft: 4 }
    // table?.c?.fireAnimationEvent('table-player-hide', freeSeat3)
    // const freeSeat4 = { seatId: 4, gameHandId: null, userWasSeated: true, timestamp: 0, showEliminationAnimation: true, playersLeft: 4 }
    // table?.c?.fireAnimationEvent('table-player-hide', freeSeat4)
    // const freeSeat5 = { seatId: 5, gameHandId: null, userWasSeated: true, timestamp: 0, showEliminationAnimation: true, playersLeft: 4 }
    // table?.c?.fireAnimationEvent('table-player-hide', freeSeat5)
  }

  // const showWinner = (rank: number, bounty = 0, isTicket = false, isBubble = false) => {
  //   const winnerDetails: any = {
  //     rank,
  //     prize: isTicket ? 0 : (rank <= 50 ? 12500 : 0),
  //     isBounty: bounty > 0,
  //     bounty,
  //     participants: 242,
  //     isChildTournament: isTicket,
  //     ticketTournamentName: isTicket ? 'WPT#50 Mini Main Event 5Cr GTD (Q1)' : '',
  //     ticketTournamentStartTime: Date.now(),
  //     isSattyTicketRefund: false,
  //     winnerPopupType: WinnerPopupType.TOURNAMENT_WINNER,
  //     isPlayerBubbleProtected: isBubble
  //   }
  //   table.c?.fireAnimationEvent('table-tournament-winner-popup-show', { ...winnerDetails })
  // }

  // const showCashPopup = (isMegaSplash = false, isBigPot = true) => {
  //   const winnerData = {
  //     userWinType: {
  //       seatId: 1,
  //       winType: 'Four of a kind',
  //       winTypeRIT: 'Four of a kind',
  //       winTypeRIT2: 'Four of a kind',
  //       winTypeDoubleBoard: 'Four of a kind'
  //     },
  //     noOfWinners: 1,
  //     winningInBB: isBigPot ? 500 : 1,
  //     winnerInfo: [{
  //       userName: 'user664',
  //       seatId: 1,
  //       balance: 4000,
  //       userCards: [],
  //       winnerProfit: 2556000,
  //       isWinTheButton: false,
  //       isSplashPotWinner: true
  //     }],
  //     winInfo: {
  //       isMegaSplash,
  //       totalPotAmount: 25000,
  //       splashPotAmount: 20000,
  //       potWithoutSplash: 5000
  //     }
  //   }
  //   table.c?.fireAnimationEvent('table-winner-popup-show', winnerData)
  // }

  const iritShow = () => {
    table?.c?.fireAnimationEvent('table-interactive-rit-actions-show', {
      id: 'INTERACTIVE_RIT',
      ritTimer: 15,
      ritOptions: [1, 2],
      lastAction: 0,
    })
  }

  const iritShow3 = () => {
    table?.c?.fireAnimationEvent('table-interactive-rit-actions-show', {
      id: 'INTERACTIVE_RIT',
      ritTimer: 15,
      ritOptions: [0, 1, 2],
      lastAction: 0,
    })
  }

  const acceptReject = () => {
    table?.c?.fireAnimationEvent('table-interactive-rit-actions-show', {
      id: 'INTERACTIVE_RIT',
      ritTimer: 15,
      ritOptions: [3, 4],
      lastAction: 0,
    })
  }

  const iritHide = () => {
    table?.c?.fireAnimationEvent('table-interactive-rit-actions-hide', { id: 'INTERACTIVE_RIT' })
  }

  const evShow = () => {
    table?.c?.fireAnimationEvent('table-player-ev-chop-action-show', {
      id: 'EV_CHOP',
      displayTime: 10,
      potAmount: 1000,
      payOut: 400,
    })
  }

  const evHide = () => {
    table?.c?.fireAnimationEvent('table-player-ev-chop-action-hide', { id: 'EV_CHOP' })
  }

  const cachedButtons = useMemo(() => {
    if (table?.isTutorial) {
      return <></>
    }
    return (
      <>
        <View style={styles.TestContainer}>
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats()} title="Shift #1" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={testActionButtons} title="Test Action Buttons" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats(SeatShiftAnimationType.Standard)} title="Shift #2" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats()} title="Shift #1" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats(SeatShiftAnimationType.Orbiting)} title="Shift #3" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats(SeatShiftAnimationType.Combined)} title="Shift #5" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={testPlayerShifting} title="Shift #5" debounceDelay={0} /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={openCards} title="Open Cards" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={dealCards} title="Deal Cards" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showCards} title="Show Cards" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showSplashSharedAmount} title="showSplashSharedAmount" /> */}
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={iritShow} title="iritShow" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={iritShow3} title="iritShow3" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={acceptReject} title="acceptReject" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={iritHide} title="iritHide" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={evShow} title="evShow" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={evHide} title="evHide" />
        </View>
        {/* <TestStaticPoints points={points.seatPoints} color={'red'} />
      <TestStaticPoints points={points.dealerPoints} color={'red'} /> */}
        {/* <TestMovingPoints points={points.seats} color={'#FFFFFF'} /> */}
        {/* <TestMovingPoints points={points.chips} color={'#FFFFFF'} /> */}
        {/* <TestMovingPoints points={points.dealers} color={'#FF0000'} /> */}
        {/* <TestStaticPoints points={points.tableConfig.card.points} color={'#FFFFFF'} /> */}
        {/* <TestMovingPoints points={points.dealers} color={'#FFFFFF'} /> */}
      </>
    )
  }, [])

  return {
    renderButtons: () => cachedButtons
  }
}
