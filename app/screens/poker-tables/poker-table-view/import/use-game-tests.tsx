import { WinnerPopupType } from '@baazi-games/connector-services/constants'
import { SEAT_SHIFT_PROGRESS } from '@constants'
import React, { useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'

import { CustomButton, CustomFastText } from '@components'

import { IAICMemberData, PokerTableType, useStores } from '@models'
import { Logger } from '@services'
import { colors } from '@theme'
import { Device } from '@utils'

import { AnimatedPoint, FloatingPoint, PlayerPoints, SeatShiftAnimationType } from './use-game-points'
import { LayoutType } from './use-game-points-layout'
import { getPointCoordinates } from './use-game-points-native'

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
  },

  Point: {
    zIndex: 100,
    position: 'absolute',
    width: 16 * Device.tableScale,
    height: 16 * Device.tableScale,
    borderRadius: 16 * Device.tableScale,
    marginLeft: -8 * Device.tableScale + Device.tableWidth / 2,
    marginTop: -8 * Device.tableScale + Device.tableHeight / 2,
    backgroundColor: colors.palette.red,
    alignItems: 'center'
  },

  Perimeter: {
    position: 'absolute',
    height: 4,
    width: 4
  },

  PointLabel: {
    lineHeight: 16,
    fontSize: 12,
    textAlign: 'center'
  }

})

const TestMovingPoints = (props: { points: readonly AnimatedPoint[] | readonly FloatingPoint[]; color: string }) => {

  const result: any[] = []

  for (let i = 0; i < props.points.length; i++) {

    const point = props.points[i]
    const label = i

    const params = point.params
    const seatShiftTimeline = point.seatShiftTimeline

    const style = useAnimatedStyle(() => {
      const coords = getPointCoordinates(params.value, seatShiftTimeline)

      return {
        backgroundColor: props.color,
        transform: [
          { translateX: coords.translateX },
          { translateY: coords.translateY }
        ]
      }
    })

    result.push(
      <Animated.View style={[styles.Point, style]} key={`point-${props.color}-${label}`}>
        <CustomFastText style={styles.PointLabel}>{label}</CustomFastText>
      </Animated.View>
    )
  }

  return <>{result}</>

}

const TestPerimeter = (props: { points; layoutType: LayoutType; color: string }) => props.points.tableConfig[props.layoutType].points.map((point, index) => (
  <Animated.View
    key={`${index}`}
    style={[
      styles.Perimeter,
      {
        backgroundColor: props.color,
        transform: [
          { translateX: point.x },
          { translateY: point.y }
        ]
      }]}
  />
))

export const useGameTests = (points: PlayerPoints, blocks, modals, table?: PokerTableType) => {

  const seatId = useRef(0)
  const store = useStores()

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

  // TODO: please remove this after sign off from gameX
  const handleShowMicroNotification = (): void => {
    [
      'STAR_PLAYER_JOINED',
      'CHIP_LEADER_CHANGED',
      'PLACES_LEFT_FOR_ITM',
      'YOUR_ARE_IN_ITM',
      'PAY_JUMP',
      'RANK_UP',
      'RANK_DOWN',
      'NONE',
      'TOP_TEN_RANK'
    ].map((item, i) => {
      setTimeout(() => {
        table?.c?.fireAnimationEvent('table-tourney-notification-show', {
          type: item,
          data: {
            username: 'user627',
            userId: 'vghjkl',
            price: 112345,
            rank: 23,
            avatarId: 4
          },
          duration: 1500
        })
      }, i * 2000)
    })
  }

  const testActionButtons = () => {
    const params = {
      'callAmount': 10,
      'fold': true,
      'check': false,
      'allIn': null,
      'raiseMax': 960,
      'userBalance': 960,
      'raiseMin': 30,
      'roundMaxBet': 20,
      'totalPotAmount': 30,
      'isPotOpen': true,
      'gameBigBlind': 10
    }
    table?.c.fireAnimationEvent('table-player-action-show', params)
  }

  const notPowerUp = () => {
    table.c?.fireAnimationEvent('table-update-latest-aic-status', {
      seatId: 0, userId: 1, data: {
        aicActiveMember: true,
        membershipExpiryDate: '2026-02-21',
        isPowerActive: false,
        powerUpEndTime: '2022-02-21'
      } as IAICMemberData, timestamp: Date.now()
    })
  }

  const selfPowerUp = () => {
    store.AICStore.updateAicMemberData({ aicActiveMember: true, membershipExpiryDate: '2026-02-21', isPowerActive: true, powerUpEndTime: '2026-02-21' })
    table.c?.fireAnimationEvent('table-aic-self-power-up', {})
  }

  const opponentPowerUp = () => {
    table?.c?.fireAnimationEvent('table-update-latest-aic-status', { seatId: 2, userId: 4543965, data: { aicActiveMember: true, membershipExpiryDate: '2026-02-21', isPowerActive: true, powerUpEndTime: '2026-02-21', showPowerUpAnimation: true, powerUpAnimationEnded: false, isTourney: false, isOpponent: true } })
  }

  const opponentPowerDown = () => {
    table?.c?.fireAnimationEvent('table-update-latest-aic-status', { seatId: 2, userId: 4543965, data: { aicActiveMember: true, membershipExpiryDate: '2026-02-21', isPowerActive: false, powerUpEndTime: '2026-02-21', showPowerUpAnimation: false, powerUpAnimationEnded: false, isTourney: false, isOpponent: true } })
  }

  const showAICBenefits = () => {
    table.c?.fireAnimationEvent('table-user-seated', { userSeated: true })
  }

  const showWinner = (rank: number, bounty = 0, isTicket = false, isBubble = false) => {
    const winnerDetails: any = {
      rank,
      prize: isTicket ? 0 : (rank <= 50 ? 12500 : 0),
      isBounty: bounty > 0,
      bounty,
      participants: 242,
      isChildTournament: isTicket,
      ticketTournamentName: isTicket ? 'WPT#50 Mini Main Event 5Cr GTD (Q1)' : '',
      ticketTournamentStartTime: Date.now(),
      isSattyTicketRefund: false,
      winnerPopupType: WinnerPopupType.TOURNAMENT_WINNER,
      isPlayerBubbleProtected: isBubble
    }
    table.c?.fireAnimationEvent('table-tournament-winner-popup-show', { ...winnerDetails })
  }

  const showCashPopup = (isMegaSplash = false, isBigPot = true) => {
    const winnerData = {
      userWinType: {
        seatId: 1,
        winType: 'Four of a kind',
        winTypeRIT: 'Four of a kind',
        winTypeRIT2: 'Four of a kind',
        winTypeDoubleBoard: 'Four of a kind'
      },
      noOfWinners: 1,
      winningInBB: isBigPot ? 500 : 1,
      winnerInfo: [{
        userName: 'user664',
        seatId: 1,
        balance: 4000,
        userCards: [],
        winnerProfit: 2556000,
        isWinTheButton: false,
        isSplashPotWinner: true
      }],
      winInfo: {
        isMegaSplash,
        totalPotAmount: 25000,
        splashPotAmount: 20000,
        potWithoutSplash: 5000
      }
    }
    table.c?.fireAnimationEvent('table-winner-popup-show', winnerData)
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
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={openCards} title="Open Cards" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={dealCards} title="Deal Cards" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showCards} title="Show Cards" /> */}
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={notPowerUp} title="Normal" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={selfPowerUp} title="Self Power-Up" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={opponentPowerUp} title="Opp Power-Up" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={opponentPowerDown} title="Opp Power-Down" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showAICBenefits} title="AIC Benefits" />
          <View>
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(1)} title="Winner 1" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(2)} title="Winner 2" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(3)} title="Winner 3" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(12)} title="Winner Prize" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(13, 0, false, true)} title="Winner Prize Bubble" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(123)} title="Winner No Prize" />
          </View>
          <View>
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(1, 2350)} title="Bounty 1" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(2, 2350)} title="Bounty 2" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(3, 2350)} title="Bounty 3" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(12, 2350)} title="Bounty Prize" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(50, 2350, false, true)} title="Bounty Prize Bubble" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(123, 0)} title="Bounty No Prize" />
          </View>
          <View>
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(1, 0, true)} title="Satty 1" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(2, 0, true)} title="Satty 2" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(3, 0, true)} title="Satty 3" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(12, 0, true)} title="Satty Ticket" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(12, 0, false, true)} title="Satty Bubble" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showWinner(123, 0, false)} title="Satty No Ticket" />
          </View>
          <View>
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showCashPopup(true)} title="Mega Splash" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showCashPopup(false)} title="Big Pot" />
            <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showCashPopup(false, false)} title="Big Hand" />
          </View>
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
