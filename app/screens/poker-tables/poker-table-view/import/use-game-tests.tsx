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

  const showTourneyBreak = (isFinalTable = false): void => {
    const breakTimer: ITourneyBreakData = {
      timeLeft: 2000,
      isAddon: false,
      isFinalTableBreak: isFinalTable
    }
    table?.c?.fireAnimationEvent('table-tourney-break-new-show', { breakTimer })
  }

  const showTourneyBreakStarting = (): void => {
    const gameTableMessagesDetails: TourneyMessageInterface = {
      id: TOURNEY_MESSAGES.BREAK_STARTING,
      headerLabel: 'Break',
      hideMessage: false,
      message: 'Break will start when hands on all tables are completed'
    }
    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
    // table?.c?.fireAnimationEvent('table-tourney-break-new-hide', { gameTableMessagesDetails })
  }

  const resetTourneyBreak = (): void => {
    table?.c?.fireAnimationEvent('table-tourney-break-new-hide', {  })
  }

  const resetTourneyMessage = (): void => {
    modals?.tourneyMessage?.current?.hide(true)
    table?.c?.fireAnimationEvent('table-tourney-message-hide', {  })
  }

  const showBlindsUp = (multiDayFinalLevel = false, isFinalLevelForRebuys = false): void => {
    const gameTableMessagesDetails: TourneyMessageInterface = {
      time: 3000,
      id: TOURNEY_MESSAGES.BLINDS_UP,
      hideMessage: true,
      headerLabel: 'Blinds Up',
      message: '',
      subMessage: ''
    }
    if (isFinalLevelForRebuys) {
      gameTableMessagesDetails.subMessage = 'Final level for rebuys'
    } else if (multiDayFinalLevel) {
      gameTableMessagesDetails.headerLabel = 'Blinds Up (Last Level)'
      gameTableMessagesDetails.subMessage = 'Survivors will carry forward their remaining stacks(highest) to the final event'
    }

    gameTableMessagesDetails.message = `${500}/${1000}${` (${50})`}`

    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
    table?.c?.fireAnimationEvent('table-tourney-break-new-hide', { gameTableMessagesDetails })
  }

  const mdtFinalLevel = (): void => {
    const gameTableMessagesDetails: TourneyMessageInterface = {
      id: TOURNEY_MESSAGES.MULTI_DAY_LAST_LEVEL,
      hideMessage: false,
      message: 'Waiting for the hands to finish on other active tables',
      headerLabel: ''
    }

    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
    table?.c?.fireAnimationEvent('table-tourney-break-new-hide', { gameTableMessagesDetails })
  }

  const tourneyFinished = (isMultiDay = false): void => {
    const gameTableMessagesDetails: TourneyMessageInterface = {
      time: 3000,
      id: TOURNEY_MESSAGES.FINISHED,
      hideMessage: false,
      headerLabel: '',
      message: '',
      subMessage: ''
    }
    if (isMultiDay) {
      const time = formatDate(new Date().getTime(), DATE_FORMAT.DO_MMM_at_H_MMA)
      gameTableMessagesDetails.id = TOURNEY_MESSAGES.QUALIFIER_COMPLETED
      gameTableMessagesDetails.subMessage = `TCOC#52 Main Event 2 Cr GTD will resume on ${time}`
    }

    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
    table?.c?.fireAnimationEvent('table-tourney-break-new-hide', { gameTableMessagesDetails })
  }

  const handForHand = (isFinalTable = false): void => {
    const gameTableMessagesDetails: TourneyMessageInterface = {
      id: TOURNEY_MESSAGES.HAND_FOR_HAND,
      headerLabel: isFinalTable ? 'Final Table Bubble' : 'Prize Bubble',
      hideMessage: false,
      message: 'Hand-for-hand play in progress',
      subMessage: isFinalTable ? 'We are 1 player away from the final table' : 'Next hand will start after all tables finish their hands'
    }
    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
    table?.c?.fireAnimationEvent('table-tourney-break-new-hide', { gameTableMessagesDetails })
  }

  const waitingForRebuy = (): void => {
    const gameTableMessagesDetails: TourneyMessageInterface = {
      id: TOURNEY_MESSAGES.WAITING_FOR_REBUY,
      message: 'Waiting for players to rebuy',
      headerLabel: '',
      showLoader: true
    }
    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
    table?.c?.fireAnimationEvent('table-tourney-break-new-hide', { gameTableMessagesDetails })
  }

  const tableShift = (): void => {
    const gameTableMessagesDetails: TourneyMessageInterface = {
      id: TOURNEY_MESSAGES.TABLE_SHIFTED, // Just to show up the message same as Blinds up
      hideMessage: true,
      time: 3000,
      headerLabel: 'Table Shifted',
      message: 'You have been moved to a new table'
    }
    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
    table?.c?.fireAnimationEvent('table-tourney-break-new-hide', { gameTableMessagesDetails })
  }

  const tourneyCancelled = (): void => {
    const gameTableMessagesDetails: TourneyMessageInterface = {
      time: 3000,
      id: TOURNEY_MESSAGES.CANCELLED,
      hideMessage: false,
      headerLabel: '',
      message: '',
      subMessage: ''
    }
    gameTableMessagesDetails.headerLabel = 'Tournament Cancelled'
    gameTableMessagesDetails.message = 'This tournament has been cancelled due to a technical problem. Your buy-ins will be refunded shortly'

    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
    table?.c?.fireAnimationEvent('table-tourney-break-new-hide', { gameTableMessagesDetails })
  }

  const blindsRollback = (blindRollback = true): void => {
    const gameTableMessagesDetails: TourneyMessageInterface = {
      time: 3000,
      id: TOURNEY_MESSAGES.BLIND_ROLLBACK,
      hideMessage: false,
      headerLabel: 'Blinds Rollback',
      message: `The blind level has been ${blindRollback ? 'rolled back' : 'rolled forward'} to maintain an average stack of ~41 big blinds`,
      subMessage: ''
    }
    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
  }

  const dealInProgress = (): void => {
    const remainingTimeInMs = 50000
    const gameTableMessagesDetails: TourneyMessageInterface = {
      time: remainingTimeInMs,
      countDown: remainingTimeInMs / 1000,
      id: TOURNEY_MESSAGES.DEAL_IN_PROGRESS,
      hideMessage: true,
      headerLabel: 'Deal making in progress',
      message: '',
      subMessage: ''
    }

    table?.c?.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
    table?.c?.fireAnimationEvent('table-tourney-break-new-hide', { gameTableMessagesDetails })
  }

  const dealResult = (type: number): void => {
    const gameTableMessagesDetails = { message: '' }
    switch (type) {
      case 1:
        gameTableMessagesDetails.message = 'This tournament is now finished since the players made a successful deal'
        break
      case 2:
        gameTableMessagesDetails.message = 'A successful deal was made between the players. Players may now play for the rank'
        break
      case 3:
        gameTableMessagesDetails.message = 'Tournament will now resume since the deal was unsuccessful'
        break
    }
    table?.c?.fireAnimationEvent('table-deal-making-message-new-show', gameTableMessagesDetails)
  }

  const dealResultHide = (): void => {
    table?.c?.fireAnimationEvent('table-deal-making-message-new-hide', { })
  }

  const tableClosed = (): void => {
    modals.gameMessage?.current?.show({ id: TOURNEY_MESSAGES.TABLE_CLOSED, message: '', showLoader: false })
  }

  const resetGameMessage = (): void => {
    modals.gameMessage?.current?.hide()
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
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats()} title="Shift #1" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats(SeatShiftAnimationType.Orbiting)} title="Shift #3" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats(SeatShiftAnimationType.Combined)} title="Shift #5" />*/}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={testPlayerShifting} title="Shift #5" debounceDelay={0} /> */}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={openCards} title="Open Cards" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={dealCards} title="Deal Cards" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showCards} title="Show Cards" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showSplashSharedAmount} title="showSplashSharedAmount" />*/}
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showPlayersLeft} title="Elimination" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showTourneyBreak(false)} title="Break" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showTourneyBreak(true)} title="FT Break" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showTourneyBreakStarting} title="Break Starting" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetTourneyBreak} title="Reset Break" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetTourneyMessage} title="Reset Message" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showBlindsUp(false, false)} title="Normal Blinds" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showBlindsUp(true, false)} title="MDT Final Blinds" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showBlindsUp(false, true)} title="Rebuy Last Blinds" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={mdtFinalLevel} title="MDT Final Level" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => tourneyFinished(false)} title="Finished" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => tourneyFinished(true)} title="Qualifier Finished" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => handForHand(false)} title="HFH" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => handForHand(true)} title="HFH FT" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={waitingForRebuy} title="Waiting Rebuy" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={tableShift} title="Table Shift" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={tourneyCancelled} title="Cancelled" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => blindsRollback(true)} title="Blinds Roll Back" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => blindsRollback(false)} title="Blinds Roll Forward" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={dealInProgress} title="Deal Progress" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={tableClosed} title="Table Closed" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetGameMessage} title="Reset Game Message" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => dealResult(1)} title="Deal Success Finish" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => dealResult(2)} title="Deal Success Continue" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => dealResult(3)} title="Deal Failed" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={dealResultHide} title="Deal Reset" />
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
