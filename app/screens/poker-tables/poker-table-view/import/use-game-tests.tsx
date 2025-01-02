import { SEAT_SHIFT_PROGRESS } from '@constants'
import React, { useCallback, useMemo, useRef } from 'react'
import { StyleSheet, View } from 'react-native'
import Animated, { useAnimatedStyle } from 'react-native-reanimated'

import { CustomButton, CustomFastText } from '@components'

import { PokerTableType, useStores } from '@models'
import { GAME_MESSAGES, Logger } from '@services'
import { colors } from '@theme'
import { Device } from '@utils'
import { RITType } from '../../poker-modals'
import { ROUND_NAME } from '../blocks'

import { AnimatedPoint, FloatingPoint, PlayerPoints, SeatShiftAnimationType, StaticPoint } from './use-game-points'
import { LayoutType } from './use-game-points-layout'
import { getPointCoordinates } from './use-game-points-native'
import { EvCashout } from '../blocks/block-player/components'
import { useNavigation } from '@react-navigation/native'
import { MSITE_PAGES } from '../../../m-site/m-site-pages'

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
  const navigation = useNavigation()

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

  const showEvCashoutBtn = (): void => {
    table?.c.fireAnimationEvent('table-ev-cashout-actions-show', {
      options: [3, 4],
      timer: 10,
      evCashoutDetails: {
        evCashoutPot: 300,
        evCashoutAmount: 300
      }
    })
  }

  const showEvCashoutAcceptance = (): void => {
    table?.c?.fireAnimationEvent('table-ev-cashout-acceptance-show', {
      evCashoutInfo: [
        { seatId: 0, type: EvCashout.Accepted },
        { seatId: 1, type: EvCashout.None },
        { seatId: 2, type: EvCashout.Rejected },
        { seatId: 3, type: EvCashout.None },
        { seatId: 4, type: EvCashout.Rejected },
        { seatId: 5, type: EvCashout.Accepted }
      ]
    })
  }

  const hideEvCashoutAcceptance = (): void => {
    table?.c?.fireAnimationEvent('table-ev-cashout-acceptance-hide', {})
  }

  const showRitRequestMessage = (): void => {
    modals.interactiveMessage.current.show(GAME_MESSAGES.INTERACTIVE_RIT, 'Thunder.. deciding on running multiple times', 10)
  }

  const showRitProgressMessage = (): void => {
    modals.interactiveMessage.current.show(GAME_MESSAGES.INTERACTIVE_RIT, 'Thunderbird deciding on running it Twice⁺¹', 8)
  }

  const showRitResponseMessage = (): void => {
    modals.interactiveMessage.current.show(GAME_MESSAGES.INTERACTIVE_RIT_DECIDED, 'Thunderbolt wants to run once')
  }

  const hideRitMessage = (): void => {
    modals.interactiveMessage.current.hide()
  }

  const evCashoutMSite = (): void => {
    navigation.navigate('MSite', { mSiteFileName: MSITE_PAGES.EV_CASHOUT_NEW_USER })
  }

  const showEVCashoutWaitingMessage = (): void => {
    modals.interactiveMessage.current.show(GAME_MESSAGES.EV_CASHOUT, 'Awaiting player(s) decision on EV Cashout', 10)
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
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={openCards} title="Open Cards" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={dealCards} title="Deal Cards" /> */}
          {/* <CustomButton type={'solid'} style={styles.TestButton} titleStyle={styles.TestButtonTitle} onPress={showCards} title="Show Cards" /> */}
          <CustomButton type='solid' style = {styles.TestButton} titleStyle = {styles.TestButtonTitle} onPress={showEvCashoutBtn} title='EV Btn' />
          <CustomButton type='solid' style = {styles.TestButton} titleStyle = {styles.TestButtonTitle} onPress={showEvCashoutAcceptance} title='Acceptance' />
          <CustomButton type='solid' style = {styles.TestButton} titleStyle = {styles.TestButtonTitle} onPress={hideEvCashoutAcceptance} title='Hide Acceptance' />
          <CustomButton type='solid' style = {styles.TestButton} titleStyle = {styles.TestButtonTitle} onPress={showRitRequestMessage} title='Show Rit Request' />
          <CustomButton type='solid' style = {styles.TestButton} titleStyle = {styles.TestButtonTitle} onPress={showRitProgressMessage} title='Show Rit In Progress' />
          <CustomButton type='solid' style = {styles.TestButton} titleStyle = {styles.TestButtonTitle} onPress={showRitResponseMessage} title='Show Rit Response' />
          <CustomButton type='solid' style = {styles.TestButton} titleStyle = {styles.TestButtonTitle} onPress={hideRitMessage} title='Hide Rit Message' />
          <CustomButton type='solid' style = {styles.TestButton} titleStyle = {styles.TestButtonTitle} onPress={showEVCashoutWaitingMessage} title='Show EV Waiting Message' />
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
