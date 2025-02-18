import { TOURNEY_MESSAGES, TourneyMessageInterface } from '@baazi-games/connector-services'
import { SEAT_SHIFT_PROGRESS } from '@constants'
import React, { useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'

import { CustomButton, CustomFastText } from '@components'
import { PokerTableType, useStores } from '@models'
import { ITourneyBreakData, ITourneyStartData, Logger } from '@services'
import { colors } from '@theme'
import { delay, Device } from '@utils'

import { AnimatedPoint, FloatingPoint, PlayerPoints, SeatShiftAnimationType, StaticPoint } from './use-game-points'
import { LayoutType } from './use-game-points-layout'
import { getPointCoordinates } from './use-game-points-native'

let userSeatId = 0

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
    backgroundColor: colors.palette.blue77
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

const TestStaticPoints = (props: { points: readonly StaticPoint[]; color: string }) => {

  const result = props.points.map((point, label) => {

    const style = {
      backgroundColor: props.color,
      transform: [
        { translateX: point.x },
        { translateY: point.y }
      ]
    }

    return (
      <View style={[styles.Point, style]} key={`point-${label}`}>
        <CustomFastText style={styles.PointLabel}>{label}</CustomFastText>
      </View>
    )

  })

  return <>{result}</>

}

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

  const testPlayerShifting = () => {
    const params = {
      'seats': [
        {
          'seatId': 0,
          'userId': 10781,
          'avatarId': 5,
          'username': 'user781',
          'stake': 396,
          'level': '1',
          'device': '',
          'location': '',
          'state': 'none',
          'cards': []
        },
        {
          'seatId': 1,
          'userId': 10461,
          'avatarId': 24,
          'username': 'user461',
          'stake': 303.62,
          'level': '1',
          'device': '',
          'location': '',
          'state': 'none',
          'cards': []
        },
        {
          'seatId': 2,
          'userId': 10442,
          'avatarId': 24,
          'username': 'user442',
          'stake': 125.38,
          'level': '1',
          'device': '',
          'location': '',
          'state': 'none',
          'cards': []
        },
        {
          'seatId': 3,
          'userId': 10423,
          'avatarId': 4,
          'username': 'user423',
          'stake': 310.14,
          'level': '1',
          'device': '',
          'location': '',
          'state': 'none',
          'cards': []
        },
        {
          'seatId': 4,
          'userId': 10471,
          'avatarId': 1,
          'username': 'user471',
          'stake': 406.45,
          'level': '1',
          'device': '',
          'location': '',
          'state': 'none',
          'cards': []
        },
        {
          'seatId': 5,
          'userId': 10472,
          'avatarId': 1,
          'username': 'user472',
          'stake': 4060.45,
          'level': '1',
          'device': '',
          'location': '',
          'state': 'none',
          'cards': []
        }
      ],
      'timestamp': 1650454256091,
      'userSeatId': (userSeatId + 1) % points.numberOfSeats,
      'previousUserSeatId': userSeatId
    }
    userSeatId = params.userSeatId
    params.seats.splice(userSeatId, 1, {
      'seatId': params.userSeatId,
      'userId': 10795,
      'avatarId': 2,
      'username': 'bhupendra07',
      'stake': 98765,
      'level': '1',
      'device': '',
      'location': '',
      'state': 'none',
      'cards': []
    })
    // table?.c.fireAnimationEvent('test-shift-seats', params)
    table?.c.fireAnimationEvent('table-zoom-players-show', params)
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

  const showTourneyBreakNew = (): void => {
    const breakTimer: ITourneyBreakData = {
      isAddon: false,
      timeLeft: 10
    }
    table?.c.fireAnimationEvent('table-tourney-break-new-show', { breakTimer })
  }

  const hideTourneyBreakNew = (): void => {
    table?.c.fireAnimationEvent('table-tourney-break-new-hide', { })
  }

  const showTournamentStart = async (isFinalTable: boolean = false): Promise<void> => {
    for (let i = 10; i > 0; i--) {
      table?.c.fireAnimationEvent('table-tourney-start-show', { tourneyStartData: { time: i, isFinalTable } as ITourneyStartData })
      await delay(1000)
    }
    table?.c.fireAnimationEvent('table-tourney-start-hide', { })
  }

  const hideTournamentStart = (): void => {
    table?.c.fireAnimationEvent('table-tourney-start-hide', { })
  }

  const showAnimation = () => {
    blocks.personalizedTargets.current.show({ header: 'Claim Reward', message: '100 Coins', achieved: true })
  }

  const showDealMessage = (message: string): void => {
    table?.c.fireAnimationEvent('table-deal-making-message-new-show', { message })
  }

  const hideDealMessage = (): void => {
    table?.c.fireAnimationEvent('table-deal-making-message-new-hide', { })
  }

  const hideAllDealStatuses = (): void => {
    table?.c.fireAnimationEvent('table-deal-making-player-hide-deal-status', { })
  }

  const showDealInProgress = (): void => {
    const gameTableMessagesDetails: TourneyMessageInterface  = {
      time: 3000,
      id: TOURNEY_MESSAGES.DEAL_IN_PROGRESS,
      headerLabel: 'Deal making in progress',
      hideMessage: true,
      message: ''
    }
    const remainingTime = 0.5 * 60 * 1000
    gameTableMessagesDetails.time = remainingTime
    gameTableMessagesDetails.countDown = remainingTime / 60000
    table?.c.fireAnimationEvent('table-tourney-message-show', { gameTableMessagesDetails })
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
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats()} title="Shift #1" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats(SeatShiftAnimationType.Orbiting)} title="Shift #3" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={handleTestShiftSeats(SeatShiftAnimationType.Combined)} title="Shift #5" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={testPlayerShifting} title="Shift #5" debounceDelay={0} /> */}
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={openCards} title="Open Cards" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={dealCards} title="Deal Cards" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showCards} title="Show Cards" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showAnimation} title="showAnimation" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showDealMessage('This tournament is now finished since the players made a successful deal')} title="Deal Success 1" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showDealMessage('A successful deal was made between the players. Players may now play for the rank')} title="Deal Success 2" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showDealMessage('Tournament will now resume since the deal was unsuccessful')} title="Deal Success 3" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={hideDealMessage} title="Hide Deal" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDealInProgress} title="Deal in progress" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={hideAllDealStatuses} title="Hide All Deal Statuses" />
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
