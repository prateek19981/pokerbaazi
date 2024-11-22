import { SEAT_SHIFT_PROGRESS } from '@constants'
import React, { ElementType, useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'

import { CustomButton, CustomFastText } from '@components'
import { IEquites, Logger, randomNumberGenerator } from '@services'
import { getImage } from '@assets'
import { PokerTableType, useStores } from '@models'
import { colors } from '@theme'
import { Device } from '@utils'

import { WinnerPopupType } from '../../poker-modals/poker-modal-winner-popup/poker-modal-winner-popup.types'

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

  const showHandStrength = (ranks: string[]) => {
    modals.handStrength.current?.show(ranks)
  }

  const resetHandStrength = () => {
    modals.handStrength.current?.reset()
  }

  const showPlayerWinType = (types: string[]): void => {
    blocks.player?.current?.getByIndex(1)?.handStrength(types)
  }

  const openCards = () => {
    // blocks.openCards.current.reset(true)
    blocks.openCards.current.open(true, ['5D', '9H', 'QS'], 'classic', 'classic')
    blocks.openCards.current.open(true, ['5D', '9H', 'QS', '4C'], 'classic', 'classic')
    blocks.openCards.current.open(true, ['5D', '9H', 'QS', '4C', '8H'], 'classic', 'classic')
    blocks.openCards.current.reset(false)
    blocks.openCards.current.open(false, ['2D', 'KH', 'KS', '9C'], 'classic', 'classic')
  }

  const showDoubleBoardCardsClassic = () => {
    blocks.openCards.current.open(true, ['5D', '', '', '', '8H', '9C', '10D', 'CB', 'CB', ''], 'classic', 'classic')
  }

  const showDoubleBoardCardsClassic2 = () => {
    blocks.openCards.current.open(true, ['5D', '8D', '10H', '', '8H', '9C', '10D', 'CB', 'CB', ''], 'classic', 'classic')
  }

  const showDoubleBoardCardsClassic5 = () => {
    blocks.openCards.current.open(true, ['5D', '8D', '', '', '', '9C', '', '', '', ''], 'classic', 'classic')
  }

  const showDoubleBoardCardsClassic3 = () => {
    blocks.openCards.current.open(true, ['5D', '', '', '', '8H', '9C', '10D', 'CB', 'CB', ''], 'classic', 'classic', null, false, false)
  }

  const showDoubleBoardCardsClassic4 = () => {
    blocks.openCards.current.open(true, ['5D', '8D', '10H', '', '8H', '9C', '10D', 'CB', 'CB', ''], 'classic', 'classic', null, false, false)
  }

  const showDoubleBoardCardsClassic6 = () => {
    blocks.openCards.current.open(true, ['5D', '8D', '', '', '', '9C', '', '', '', ''], 'classic', 'classic', null, false, false)
  }

  const showDoubleBoardCards = () => {
    blocks.openCards.current.open(true, ['5D', '', '', '', '8H', '9C', '10D', 'CB', 'CB', ''], 'classic', 'classic', null, true)
  }

  const showDoubleBoardCards2 = () => {
    blocks.openCards.current.open(true, ['5D', '8D', '10H', '', '8H', '9C', '10D', 'CB', 'CB', ''], 'classic', 'classic', null, true)
  }

  const showDoubleBoardCards5 = () => {
    blocks.openCards.current.open(true, ['5D', '8D', '', '', '', '9C', '', '', '', ''], 'classic', 'classic', null, true)
  }

  const showDoubleBoardCards3 = () => {
    blocks.openCards.current.open(true, ['5D', '', '', '', '8H', '9C', '10D', 'CB', 'CB', ''], 'classic', 'classic', null, true, false)
  }

  const showDoubleBoardCards4 = () => {
    blocks.openCards.current.open(true, ['5D', '8D', '10H', '', '8H', '9C', '10D', 'CB', 'CB', ''], 'classic', 'classic', null, true, false)
  }

  const showDoubleBoardCards6 = () => {
    blocks.openCards.current.open(true, ['5D', '8D', '', '', '', '9C', '', '', '', ''], 'classic', 'classic', null, true, false)
  }

  const resetDoubleBoardCards = () => {
    blocks.openCards.current.reset()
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

  const showOuts = () => {
    const equities: IEquites = {
      '0': {
        equity: 79.87,
        winOuts: 12,
        tieOuts: 0,
        isAhead: false
      }
    }
    table?.c.fireAnimationEvent('table-win-percentage', { equities })
  }

  const showTeaseAnimation = () => {
    blocks.splashThePot?.current?.showSplashAnimation({ amount: 0, isMegaSplash: false })
  }

  const showSplashAnimation = () => {
    blocks.splashThePot?.current?.showSplashAnimation({ amount: randomNumberGenerator(1000, 20000), isMegaSplash: false }, false)
  }

  const resetSplashAnimation = () => {
    blocks.splashThePot?.current?.reset()
    blocks.winner?.current?.getAll().forEach(winner => winner.reset())
  }

  const makeTheDrop = () => {
    blocks.splashThePot?.current?.showSplashAnimation({ amount: randomNumberGenerator(1000, 20000) }, true)
  }

  const makeTheMegaDrop = () => {
    blocks.splashThePot?.current?.showSplashAnimation({ amount: randomNumberGenerator(1000, 200000), isMegaSplash: true }, true)
  }

  const finishHand = () => {
    const winnerSeatIds: number[] = [0, 1, 2]
    blocks.splashThePot?.current?.showSplashWinnerAnimation(winnerSeatIds)

    winnerSeatIds.forEach(winnerSeatId => {
      blocks.winner.current?.getByIndex(winnerSeatId)?.show(
        true,
        winnerSeatId,
        '100',
        false,
        true
      )
    })
  }

  const showMegaNotification = () => {
    // 'table-mega-splash-show'
    store.ToasterStore.showNotification({
      title: 'Mega Splash',
      description: 'dropped on 6PLO - 100/200! Watch the action unfold!',
      imageUrl: getImage('splash_pot_icon').uri,
      data: '',
      messageId: '',
      sentTime: 0,
      duration: 10000,
      redirectionData: {
        'tableId': 282212,
        'configId': 200512,
        'serverAddress': '3.6.194.29:8080',
        'lobbyId': 1,
        'gameId': 1,
        'roomId': 'Texas 5-10 Normal Table 282212',
        'id': 'Texas 5-10 Normal Table 282212_200512',
        'maxPlayersCount': 6,
        'newGameEngine': true,
        'uniquePlayerId': 282212,
        'zoomConfigId': 200512,
        'isMegaSplash': true
      },
      containerStyle: {
        justifyContent: 'space-between'
      },
      actionButton: store.PokerTables.canJoinTables && 'View Table',
      actionButtonStyle: {},
      titleStyle: {
        color: colors.palette.yellowF7
      }
    })
  }

  const showSplashPopup = () => {
    modals.winnerPopup?.current?.show({
      winnerPopupType: WinnerPopupType.MEGA_SPLASH,
      noOfWinners: 1,
      userWinType: {
        seatId: 5,
        winType: '',
        winTypeRIT: ''
      },
      winInfo: {
        isMegaSplash: false,
        potWithoutSplash: 100000,
        splashPotAmount: 300000,
        totalPotAmount: 400000
      },
      winnerInfo: [
        {
          activeAvatar: 'internal',
          avatarExternalImage: '',
          avatarId: 2,
          balance: 1852.5,
          isSplashPotWinner: true,
          isWinTheButton: false,
          seatId: 5,
          userCards: [Array],
          userName: 'user571',
          winnerProfit: 7.5
        },
        {
          activeAvatar: 'internal',
          avatarExternalImage: '',
          avatarId: 5,
          balance: 1852.5,
          isSplashPotWinner: true,
          isWinTheButton: false,
          seatId: 5,
          userCards: [Array],
          userName: 'user1010',
          winnerProfit: 7.5
        },
        {
          activeAvatar: 'internal',
          avatarExternalImage: '',
          avatarId: 8,
          balance: 1852.5,
          isSplashPotWinner: true,
          isWinTheButton: false,
          seatId: 5,
          userCards: [Array],
          userName: 'user958',
          winnerProfit: 7.5
        }
      ],
      winningInBB: 0.8
    })
  }

  const showBombPot = () => {
    table?.c.fireAnimationEvent('table-bomb-pot-show', { amount: String(Math.floor(Math.random() * (199 - 2)) + 1), isBombPot: true })
  }

  const showFlop = () => {
    table?.c.fireAnimationEvent('table-open-cards-open', { openCards: ['5D', '8H', '9S'] })
  }

  const showTurn = () => {
    table?.c.fireAnimationEvent('table-open-cards-open', { openCards: ['5D', '8H', '9S', '10C'] })
  }

  const showRiver = () => {
    table?.c.fireAnimationEvent('table-open-cards-open', { openCards: ['5D', '8H', '9S', '10C', '4H'] })
  }

  const showDoubleBoard = () => {
    table?.c.fireAnimationEvent('table-open-cards-open', { openCards: ['5D', '8H', '9S', '', '', '9D', '10D', '8H', '', ''], isDoubleBoard: true })
    // blocks.openCards?.current.open(true, ['5D', '8H', '9C', '', '', '9D', '10D', '8C', '', ''], 'classic', 'classic', null, false, false)
  }

  const showDoubleBoard2 = () => {
    table?.c.fireAnimationEvent('table-open-cards-open', { openCards: ['5D', '8H', '9S', '10H', '', '9D', '10D', '8H', '2S', ''], isDoubleBoard: true })
    // blocks.openCards?.current.open(true, ['5D', '8H', '9C', '10H', '', '9D', '10D', '8C', '2S', ''], 'classic', 'classic', null, false, false)
  }

  const showDoubleBoard3 = () => {
    table?.c.fireAnimationEvent('table-open-cards-open', { openCards: ['5D', '8H', '9S', '10H', '4S', '9D', '10D', '8H', '2S', 'KC'], isDoubleBoard: true })
    // blocks.openCards?.current.open(true, ['5D', '8H', '9C', '10H', '4S', '9D', '10D', '8C', '2S', 'KC'], 'classic', 'classic', null, false, false)
  }

  const resetBombAndDouble = () => {
    table?.c.fireAnimationEvent('table-bomb-pot-reset', {})
    table?.c.fireAnimationEvent('table-open-cards-reset', {})
  }

  const resetPot = () => {
    blocks.bankChips?.current?.updateTotalPotAmount('')
  }

  const potWithBomb = () => {
    blocks.bankChips?.current?.updateTotalPotAmount('100', '', true)
  }

  const potWithoutBomb = () => {
    blocks.bankChips?.current?.updateTotalPotAmount('230')
  }

  const showDoubleBoardRabbit = () => {
    table?.c.fireAnimationEvent('table-rabbit-show', { isDoubleBoard: true })
  }

  const runDoubleBoardRabbit = () => {
    table?.c.fireAnimationEvent('table-rabbit-run', { openCards: [['AC', '5D', 'KS', 'AD', '6C'], ['9S', 'KH', 'QD', 'QH', 'JC']], isDoubleBoard: true })
  }

  const runDoubleBoardRabbit2 = () => {
    table?.c.fireAnimationEvent('table-rabbit-run', { openCards: [['AC', '5D'], ['9S', 'KH']], isDoubleBoard: true })
  }

  const runDoubleBoardRabbit3 = () => {
    table?.c.fireAnimationEvent('table-rabbit-run', { openCards: [['AC'], ['9S']], isDoubleBoard: true })
  }

  const showRabbit = () => {
    table?.c.fireAnimationEvent('table-rabbit-show', {})
  }

  const runRabbit = () => {
    table?.c.fireAnimationEvent('table-rabbit-run', { openCards: [['AC', '5D', '3H', '5C', 'KS']] })
  }

  const runRabbit2 = () => {
    table?.c.fireAnimationEvent('table-rabbit-run', { openCards: [['AC', '5D']] })
  }

  const runRabbit3 = () => {
    table?.c.fireAnimationEvent('table-rabbit-run', { openCards: [['AC']] })
  }

  const resetRabbit = () => {
    blocks.rabbitCards?.current?.reset()
  }

  const highlightCards = () => {
    table?.c.fireAnimationEvent('table-open-cards-best-cards', { openCards: ['5D', '8H', '9S'], isSecondBoard: false, winType: 'Three of a kind'})
  }

  const highlightCards2 = () => {
    table?.c.fireAnimationEvent('table-open-cards-best-cards', { openCards: ['9D', '4S', 'KC'], isSecondBoard: true, winType: 'Flush' })
  }

  const showTopUp = () => {
    table?.c.fireAnimationEvent('topup-arrow-animate', { isTransactionWinnings: false })
  }

  const showOffload = () => {
    table?.c.fireAnimationEvent('topup-arrow-animate', { isTransactionWinnings: true })
  }

  const offloadChips = (): void => {
    const response = {
      id: 9,
      transferredChips: randomNumberGenerator(1000, 200000)
    }
    table?.c.fireAnimationEvent('table-buyout-status-show', response)
  }

  const offloadChipsEligibilityMessage = (): void => {
    table?.c.fireAnimationEvent('chips-offload-eligibility-message-show', { difference: 100.8781 })
  }

  const topupStatusAnimation = (value: 0 | 1 | 2): void => {
    table?.c.fireAnimationEvent('table-top-up-show-status', {
      isTopUpSuccess: value === 1,
      topUpMessage: value === 0 ? 'Top-up Pending' : 'Top-up Failed'
    })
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
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showOuts} title="Show Outs" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showTeaseAnimation} title="STPTease" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={makeTheDrop} title="STPDrop" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={makeTheMegaDrop} title="STPMegaDrop" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={finishHand} title="STPFinish" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showMegaNotification} title="STPNotify" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showSplashPopup} title="STPPopup" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showSplashAnimation} title="STPDropAlready" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetSplashAnimation} title="STPReset" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCardsClassic} title="DB => Classic" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCardsClassic2} title="DB => Classic (more)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCardsClassic5} title="DB => Classic (less)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCardsClassic3} title="DB => Classic (WO Sync)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCardsClassic4} title="DB => Classic (more - WO Sync)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCardsClassic6} title="DB => Classic (less - WO Sync)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCards} title="DB => All Turns" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCards2} title="DB => All Turns (more)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCards5} title="DB => All Turns (less)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCards3} title="DB => All Turns (WO Sync)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCards4} title="DB => All Turns (more - WO Sync)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardCards6} title="DB => All Turns (less - WO Sync)" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetDoubleBoardCards} title="Reset Double Board Cards" /> */}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showOuts} title="Show Outs" />*/}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showTeaseAnimation} title="STPTease" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={makeTheDrop} title="STPDrop" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={makeTheMegaDrop} title="STPMegaDrop" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={finishHand} title="STPFinish" /> */}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showMegaNotification} title="STPNotify" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showSplashPopup} title="STPPopup" />*/}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showSplashAnimation} title="STPDropAlready" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetSplashAnimation} title="STPReset" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoardRabbit} title="DB Rabbit" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={runDoubleBoardRabbit} title="DB Run" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={runDoubleBoardRabbit2} title="DB Run 2" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={runDoubleBoardRabbit3} title="DB Run 3" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showRabbit} title="Rabbit" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={runRabbit} title="Run" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={runRabbit2} title="Run 2" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={runRabbit3} title="Run 3" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetRabbit} title="Reset" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={potWithBomb} title="Bomb Pot" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={potWithoutBomb} title="WO Bomb Pot" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetPot} title="Reset Pot" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showHandStrength(['Flush', 'Flush'])} title="HS" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetHandStrength} title="Reset HS" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showBombPot} title="BP Show" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showFlop} title="Show Flop" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showTurn} title="Show Turn" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showRiver} title="Show River" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoard} title="DB Show Flop" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoard2} title="DB Show Turn" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showDoubleBoard3} title="DB Show River" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={highlightCards} title="Highlight 1" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={highlightCards2} title="Highlight 2" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetBombAndDouble} title="BP-DB Reset" /> */}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showHandStrength(['high card'])} title="Hand Strength" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showHandStrength(['one pair'])} title="Hand Strength" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showHandStrength(['three of a kind', 'straight flush'])} title="Hand Strength DB" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={resetHandStrength} title="Reset Hand Strength" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showPlayerWinType(['two pair'])} title="Win Type" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showPlayerWinType(['three of a kind', 'straight flush'])} title="Win Type 2" />*/}
          {/*<CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => showPlayerWinType([])} title="Reset Win Type" />*/}
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showTopUp} title="Top-up Icon" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showOffload} title="Offload Icon" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => topupStatusAnimation(0)} title="Top-up Pending" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => topupStatusAnimation(1)} title="Top-up Success" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={() => topupStatusAnimation(2)} title="Top-up Failed" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={offloadChips} title="Offload Success" />
          <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={offloadChipsEligibilityMessage} title="offloadChipsEligibilityMessage" />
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
