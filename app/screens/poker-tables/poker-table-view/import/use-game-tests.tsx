import React, { useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'
import { colors } from '@theme'
import { Device } from '@utils'
import { ErrorHandler } from '@services'
import { CustomButton, CustomFastText } from '@components'

import { PokerTableView } from '../../../../models/poker-tables/poker-table-view'
import { PokerTableViewNew } from '../../../../models/poker-tables/poker-table-view-new'

import { AnimatedPoint, FloatingPoint, PlayerPoints, SeatShiftAnimationType, StaticPoint } from './use-game-points'
import { getPointCoordinates } from './use-game-points-native'
import { LayoutType } from './use-game-points-layout'
import { WinnerDataInterface, WinnerPopupType } from '../../poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.types'

let userSeatId = 0

const styles = StyleSheet.create({

  TestContainer: {
    position: 'absolute',
    bottom: 130 * Device.tableScale,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1001,
    left: 0,
    right: 0
  },

  // eslint-disable-next-line react-native/no-unused-styles
  TestButton: {
    alignItems: 'center',
    height: 17 * Device.tableScale,
    marginVertical: 5 * Device.tableScale,
    marginHorizontal: 5 * Device.tableScale,
    paddingHorizontal: 5 * Device.tableScale,
    paddingVertical: 0,
    backgroundColor: colors.palette.blue77
  },

  // eslint-disable-next-line react-native/no-unused-styles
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
    alignItems: 'center',
  },

  Perimeter: {
    position: 'absolute',
    height: 4,
    width: 4,
  },

  PointLabel: {
    lineHeight: 16,
    fontSize: 12,
    textAlign: 'center',
  },

})

const TestStaticPoints = (props: { points: readonly StaticPoint[], color: string }) => {

  const result = props.points.map((point, label) => {

    const style = {
      backgroundColor: props.color,
      transform: [
        { translateX: point.x },
        { translateY: point.y },
      ],
    }

    return (
      <View style={[styles.Point, style]} key={`point-${label}`}>
        <CustomFastText style={styles.PointLabel}>{label}</CustomFastText>
      </View>
    )

  })

  return <>{result}</>

}

const TestMovingPoints = (props: { points: readonly AnimatedPoint[] | readonly FloatingPoint[], color: string }) => {

  const result = []

  for (let i = 0; i < props.points.length; i++) {

    const point = props.points[i]
    const label = i

    const params = point.params
    const seatShiftTimeline = point.seatShiftTimeline

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const style = useAnimatedStyle(() => {
      const coords = getPointCoordinates(params.value, seatShiftTimeline)

      return {
        backgroundColor: props.color,
        transform: [
          { translateX: coords.translateX },
          { translateY: coords.translateY },
        ],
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

const TestPerimeter = (props: { points, layoutType: LayoutType, color: string }) => {

  return props.points.tableConfig[props.layoutType].points.map((point, index) => (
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
}

export const useGameTests = (points: PlayerPoints, blocks, modals, table?: PokerTableView | PokerTableViewNew) => {

  const seatId = useRef(0)

  const getNextShiftedSeatId = useCallback(() => {
    const allIds = Array(points.numberOfSeats)
      .fill(0).map((v, i) => i)
      .filter(item => item !== seatId.current)
    const randomIndex = Math.round(Math.random() * (allIds.length - 1))
    seatId.current = allIds[randomIndex]
    return seatId.current
  }, [])

  const shiftSeats = useCallback(async (type: SeatShiftAnimationType = null) => {
    try {
      table && table.setShiftSeats(1)

      await Promise.all([
        blocks.dealCards.current.hidePercentage(),
      ].concat(
        blocks.emoji?.current?.getAll().map(emoji => emoji.hide())
      ).concat(
        blocks.chatBubble.current?.getAll().map(bubble => bubble.hide())
      ))

      await points.shiftSeats(getNextShiftedSeatId(), type)

      table && table.setShiftSeats(2)

    } catch (err) {
      ErrorHandler.log(`Shift Seats: ${JSON.stringify({ err })}`)
    }
  }, [table])

  const handleTestShiftSeats = useCallback((type?: SeatShiftAnimationType) => () => shiftSeats(type), [])

  // const showHandStrength = (string) => {
  //   modals.handStrengthMeter.current?.update(string)
  //   modals.handStrengthMeter.current?.show(string)
  // }

  const openCards = () => {
    // blocks.openCards.current.reset(true)
    blocks.openCards.current.open(true, ["5D", "9H", "QS"], 'classic', 'classic')
    blocks.openCards.current.open(true, ["5D", "9H", "QS", "4C"], 'classic', 'classic')
    blocks.openCards.current.open(true, ["5D", "9H", "QS", "4C", "8H"], 'classic', 'classic')
    blocks.openCards.current.reset(false)
    blocks.openCards.current.open(false, ["2D", "KH", "KS", "9C"], 'classic', 'classic')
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['5S', '2C'],
        },
      ],
      userCards: ['5S', '2C'],
      userSeatId: 0,
      timestamp: 1675846701010,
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
          cards: ['4H', '4S'],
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['9D', 'JH'],
        },
      ],
      userCards: ['9D', 'JH'],
      userSeatId: 0,
      timestamp: 1675846701010,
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
          cards: ['CB', '4S'],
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['CB', 'CB'],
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
          cards: ['2C'],
        },
      ],
      userCards: ['2C'],
      userSeatId: 0,
      timestamp: 1675846701010,
    }
    await blocks.dealCards?.current?.dealCards(false, userSeats1.userSeats, 0, 'classic')
    await blocks.dealCards?.current?.openCards(false, userSeats1.userSeats, 0, 'classic')
  }

  const testPlayerShifting = () => {
    const params = {
      "seats": [
        {
          "seatId": 0,
          "userId": 10781,
          "avatarId": 5,
          "username": "user781",
          "stake": 396,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        },
        {
          "seatId": 1,
          "userId": 10461,
          "avatarId": 24,
          "username": "user461",
          "stake": 303.62,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        },
        {
          "seatId": 2,
          "userId": 10442,
          "avatarId": 24,
          "username": "user442",
          "stake": 125.38,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        },
        {
          "seatId": 3,
          "userId": 10423,
          "avatarId": 4,
          "username": "user423",
          "stake": 310.14,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        },
        {
          "seatId": 4,
          "userId": 10471,
          "avatarId": 1,
          "username": "user471",
          "stake": 406.45,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        },
        {
          "seatId": 5,
          "userId": 10472,
          "avatarId": 1,
          "username": "user472",
          "stake": 4060.45,
          "level": "1",
          "device": "",
          "location": "",
          "state": "none",
          "cards": []
        }
      ],
      "timestamp": 1650454256091,
      "userSeatId": (userSeatId + 1) % points.numberOfSeats,
      "previousUserSeatId": userSeatId
    }
    userSeatId = params.userSeatId
    params.seats.splice(userSeatId, 1, {
      "seatId": params.userSeatId,
      "userId": 10795,
      "avatarId": 2,
      "username": "bhupendra07",
      "stake": 98765,
      "level": "1",
      "device": "",
      "location": "",
      "state": "none",
      "cards": []
    })
    // table.c.fireAnimationEvent('test-shift-seats', params)
    table.c.fireAnimationEvent('table-zoom-players-show', params)
  }

  const testActionButtons = () => {
    const params = {
      "callAmount": 10,
      "fold": true,
      "check": false,
      "allIn": null,
      "raiseMax": 960,
      "userBalance": 960,
      "raiseMin": 30,
      "roundMaxBet": 20,
      "totalPotAmount": 30,
      "isPotOpen": true,
      "gameBigBlind": 10,
    }
    table.c.fireAnimationEvent('table-player-action-show', params)
  }
  const bigRank: WinnerDataInterface = {
    handStrength: 'Straight Flush',
    message: 'Like a shooting star, this is a rare sight straight from the poker gods!',
    potAmount: 1200,
    handId: '123456',
    smallBlind: 100,
    bigBlind: 200,
    gameId: 1,
    minWinInBBByGameId: 150,
    winnerPopupType: WinnerPopupType.BIG_HAND_STRENGTH
  }

  const bigPot: WinnerDataInterface = {
    handStrength: '',
    message: 'Big Pot',
    potAmount: 200000,
    handId: '987654',
    smallBlind: 100,
    bigBlind: 200,
    gameId: 17,
    winnerPopupType: WinnerPopupType.BIG_POT
  }

  const tournamentWinner1: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 20000,
    participants: 255,
    rank: 1,
    gameId: 1,
    bounty: 1200,
    winnerPopupType: WinnerPopupType.TOURNAMENT_WINNER
  }

  const tournamentWinner2: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 20000,
    participants: 255,
    rank: 2,
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_WINNER
  }

  const tournamentWinner3: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 20000,
    participants: 255,
    rank: 3,
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_WINNER
  }

  const boWithMoney: any = {
    tournamentName: '(RE Satty) 500X Daily',
    winAmount: 20000,
    participants: 255,
    rank: 10,
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_BUST_OUT
  }

  const boWithMoney2: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 20000,
    participants: 255,
    rank: 125,
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_BUST_OUT
  }

  const boWithOutMoney: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 0,
    participants: 255,
    rank: 1254,
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_BUST_OUT
  }

  const boWithTicket: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac Daily',
    winAmount: 0,
    participants: 255,
    rank: 12545,
    ticket: {
      name: '(RE Satty) 500X Daily 1 lac',
      date: '2024-05-06 20:30:00',
      serverUrl: 'null',
      serverId: 0,
      tournamentId: 1
    },
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_BUST_OUT
  }

  const boWithTicket2: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 0,
    participants: 255,
    rank: 12543,
    bounty: 0,
    ticket: {
      name: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
      date: '2024-06-26 20:30:00',
      serverUrl: 'null',
      serverId: 0,
      tournamentId: 1
    },
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_BUST_OUT
  }

  const boWithBounty: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 20000,
    participants: 255,
    rank: 125,
    bounty: 12000,
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_BUST_OUT
  }

  const immediateBounty: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    participants: 23,
    bounty: 120,
    gameId: 1,
    winnerPopupType: WinnerPopupType.BOUNTY_WIN
  }

  const sngWinner1: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 20000,
    participants: 0,
    bounty: 0,
    rank: 1,
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_WINNER
  }

  const sngOutOfMoney: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 0,
    participants: 0,
    bounty: 0,
    rank: 3,
    gameId: 1,
    winnerPopupType: WinnerPopupType.TOURNAMENT_BUST_OUT
  }

  const sngWinner: any = {
    tournamentName: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
    winAmount: 0,
    participants: 0,
    bounty: 0,
    rank: 2,
    gameId: 1,
    ticket: {
      name: '(RE Satty) 500X Daily 1 lac GTD Daily Afternoon Sprint',
      date: '2024-02-13 18:30:00',
      serverUrl: 'null',
      serverId: 0,
      tournamentId: 1
    },
    winnerPopupType: WinnerPopupType.TOURNAMENT_BUST_OUT
  }

  const winnerPopupShow = (data) => {
    // modals.tourneyBreak?.current?.show({ message: 'Showing message' })
    // modals.tourneyMessage?.current?.show({ message: 'Showing message' })
    // modals.gameMessage?.current?.show({ message: 'Showing message' })
    modals.winnerPopup?.current?.show(data)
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
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={openCards} title="Open Cards" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={dealCards} title="Deal Cards" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showCards} title="Show Cards" /> */}
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(bigRank)} title="Winner Big Rank" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(bigPot)} title="Winner Big Pot" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(tournamentWinner1)} title="Tourney Winner 1" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(tournamentWinner2)} title="Tourney Winner 2" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(tournamentWinner3)} title="Tourney Winner 3" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(boWithMoney)} title="Bust-Out Money" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(boWithMoney2)} title="Bust-Out Money 2" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(boWithOutMoney)} title="Bust-Out WO Money" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(boWithTicket)} title="Bust-Out Ticket" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(boWithTicket2)} title="Bust-Out Ticket 2" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(boWithBounty)} title="Bust-Out Bounty" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(immediateBounty)} title="Immediate Bounty" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(sngWinner1)} title="SNG Winner 1" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(sngWinner)} title="SNG Winner" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => winnerPopupShow(sngOutOfMoney)} title="SNG Out of Money" />
        </View>
        {/* <TestStaticPoints points={points.seatPoints} color={'red'} /> */}
        {/* <TestStaticPoints points={points.dealerPoints} color={'red'} /> */}
        {/* <TestMovingPoints points={points.seats} color={'#FFFFFF'} /> */}
        {/* <TestMovingPoints points={points.chips} color={'#FFFFFF'} /> */}
        {/* <TestMovingPoints points={points.dealers} color={'#FF0000'} /> */}
        {/* <TestStaticPoints points={points.tableConfig['card'].points} color={'#FFFFFF'} /> */}
        {/* <TestMovingPoints points={points.dealers} color={'#FFFFFF'} /> */}
      </>
    )
  }, [])

  return {
    renderButtons: () => cachedButtons,
  }
}
