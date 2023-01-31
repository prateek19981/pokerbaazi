import React, { useEffect, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import Animated, { useSharedValue } from 'react-native-reanimated'
import { CustomImage, CustomImageBackground, CustomButton } from '@components'
import { useGamePoints, SeatShiftAnimationType } from '../../../app/screens/poker-tables/poker-table-view-new/import/use-game-points'
import { assets } from '../../../app/screens/poker-tables/poker-table-view-new/poker-table-view-new.assets'
import { DURATION_BLOCKS } from '../../../app/screens/poker-tables/poker-table-view-new/poker-table-view-new.config'
import { UseCase } from '../../views'
import { styles } from './table-animations-new.styles'
import { useGameTests } from '../../../app/screens/poker-tables/poker-table-view-new/import/use-game-tests'

import {
  ALL_CARDS, RANDOM,
  BlockRit, BlockRitRef,
  BlockEmojis, BlockEmojisRef,
  BlockDealers, BlockDealersRef,
  BlockWinners, BlockWinnersRef,
  BlockTimings, BlockTimingsRef,
  BlockDetails, BlockDetailsRef,
  BlockDealCards, BlockDealCardsRef,
  BlockOpenCards, BlockOpenCardsRef,
  BlockBankChips, BlockBankChipsRef,
  BlockUserChips, BlockUserChipsRef,
  BlockChatsBubble, BlockChatsBubbleRef,
  BlockPlayerHandStrength, BlockPlayerHandStrengthRef,
  BlockPlayers, BlockPlayersRef, BlockPlayerTurnsBadge,
  BlockTimeExtra, BlockTimeExtraRef,
  BlockStatuses, BlocStatusesRef,
  DeckType,
} from '../../../app/screens/poker-tables/poker-table-view-new/blocks'

const random = (min, max) => Math.floor(min + Math.random() * (max + 1 - min))

const NUMBER_OF_SEATS = 8
const NUMBER_OF_CARDS = 6
const PERIMETER_POINTS_COUNT = 100

const TABLE_DESK_TYPE = 'classic'
const IS_PLO6 = false

const SEAT_IDS = Array(NUMBER_OF_SEATS)
  .fill(0)
  .reduce((prev) => {
    const randomUnique = (prev, min, max) => {
      const number = random(min, max)
      if (prev.includes(number)) {
        return randomUnique(prev, min, max)
      }
      return number
    }
    const number = randomUnique(prev, 0, NUMBER_OF_SEATS - 1)
    prev.push(number)
    return prev
  }, [])

const USER_INFO = {
  avatarId: 1,
  cards: ['CB', 'CB'],
  level: 'SOLDIER',
  seatId: 1,
  stake: 28.46,
  state: 'waitingForBlinds',
  userId: 1631253,
  username: 'user871',
}

const DISABLED_SEAT = []

const USERS = SEAT_IDS.map((seatId) => Object.assign({}, USER_INFO, { stake: seatId, seatId })).filter(user => !DISABLED_SEAT.includes(user.seatId))

interface GameBlocks {
  dealCards: React.MutableRefObject<BlockDealCardsRef>,
  bankChips: React.MutableRefObject<BlockBankChipsRef>,
  userChips: React.MutableRefObject<BlockUserChipsRef>,
  openCards: React.MutableRefObject<BlockOpenCardsRef>,
  playerHandStrength: React.MutableRefObject<BlockPlayerHandStrengthRef>,
  dealer: React.MutableRefObject<BlockDealersRef>,
  winner: React.MutableRefObject<BlockWinnersRef>,
  timing: React.MutableRefObject<BlockTimingsRef>,
  timeExtra: React.MutableRefObject<BlockTimeExtraRef>,
  players: React.MutableRefObject<BlockPlayersRef>,
  rit: React.MutableRefObject<BlockRitRef>,
  details: React.MutableRefObject<BlockDetailsRef>,
  chatBubble: React.MutableRefObject<BlockChatsBubbleRef>,
  emoji: React.MutableRefObject<BlockEmojisRef>,
  status: React.MutableRefObject<BlocStatusesRef>,
}

export const NewTableAnimationStory = () => {
  const blocksNotInitialized = useSharedValue(false, true)

  const points = useGamePoints('demo-table', NUMBER_OF_SEATS, NUMBER_OF_CARDS, PERIMETER_POINTS_COUNT)

  const [ready, setReady] = useState(false)

  const imageSource = assets.Desk[TABLE_DESK_TYPE]
  const backgroundSource = assets.Background[TABLE_DESK_TYPE]

  const blocks: GameBlocks = {
    dealCards: useRef(null),
    bankChips: useRef(null),
    userChips: useRef(null),
    openCards: useRef(null),
    playerHandStrength: useRef(null),
    dealer: useRef(null),
    winner: useRef(null),
    timing: useRef(null),
    timeExtra: useRef(null),
    players: useRef(null),
    details: useRef(null),
    rit: useRef(null),
    chatBubble: useRef(null),
    emoji: useRef(null),
    status: useRef(null),
  }

  const tests = useGameTests(points, blocks, null)

  useEffect(() => {
    if (!ready) {
      // points.initialize(NUMBER_OF_SEATS, NUMBER_OF_CARDS, 500)
      // points.shiftSeats(0)

      setReady(true)
    }
  }, [points, ready])

  const ChipsUseCase = () => {

    const onBet = (animation = true, multiplier = 1) => {
      blocks.userChips.current.betChips(animation, [
        {
          seatId: 0,
          amount: 5 * multiplier,
        },
        {
          seatId: 1,
          amount: 50 * multiplier,
        },
        {
          seatId: 2,
          amount: 100 * multiplier,
        },
        {
          seatId: 3,
          amount: 1000 * multiplier,
        },
        {
          seatId: 4,
          amount: 10000 * multiplier,
        },
        {
          seatId: 5,
          amount: 100000 * multiplier,
        },
        {
          seatId: 6,
          amount: 100000 * multiplier,
        },
        {
          seatId: 7,
          amount: 100000 * multiplier,
        },
      ])
    }

    const onCollect = (animation = true) => async () => {
      blocks.userChips.current.collectChips(animation)
      blocks.bankChips.current.collectChips(true, SEAT_IDS.map((seatId) => ({ seatId })))
    }

    return (
      <UseCase text={'Should play bet chips animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Bet"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => onBet(true)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Update"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => onBet(true, random(1, 10))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => onBet(false)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Collect"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onCollect(true)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onCollect(false)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const BankUseCase = () => {
    const timerIds = useRef([])

    const onWin = async () => {
      const winnerInfo = SEAT_IDS.map((seatId) => ({ seatId, amount: 100 }))
      await blocks.bankChips.current?.isWait()
      blocks.bankChips.current?.winChips(true, winnerInfo, () => {})
      const winners = Array(3).fill(0).map((v, k) => k)
      await blocks.bankChips?.current?.isWait()
      await Promise.all(
        winners.map(index => {
          return blocks.winner.current.getByIndex(index).show(true, index, '1024L', false)
        })
      )
    }

    const onStacks = (animation = true, multiplier = 1) => {
      const length = 3
      const ritLength = 3
      blocks.bankChips.current.updatePotsAmounts(animation, {
        pots: new Array(length).fill(0).map((_, i) => (i + multiplier) * 1),
        potsRit: new Array(ritLength).fill(0).map((_, i) => Math.round((i + multiplier) * 1000.70)),
      }, (value) => `${value}`)
    }

    const onStacksInTurn = () => {
      timerIds.current.forEach(id => clearTimeout(id))
      Array(14).fill(0).forEach((_, id) => {
        const timerId = setTimeout(() => {
          const pots = Array(Math.min(id, 7)).fill(0).map((_, i) => Math.round((i + 1) * 10.700))
          blocks.bankChips.current.updatePotsAmounts(true, {
            pots,
            potsRit: id < 7 ? [] : Array(id % 7).fill(0).map((_, i) => Math.round((i + 1) * 1000)),
          }, (value) => `${value}`)
        }, id * 1000)
        timerIds.current.push(timerId)
      })
    }

    const onReset = () => {
      timerIds.current.forEach(id => clearTimeout(id))
      blocks.bankChips.current.reset(true)
    }

    const updateTotalPotAmount = () => {
      blocks.bankChips.current.updateTotalPotAmount(true, Math.round(Math.random() * 1000), false)
    }

    return (
      <UseCase text={'Should play bet chips animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Stacks"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => onStacks(true, random(1, 10))}
            containerStyle={styles.ButtonContainer}
          />
         <CustomButton
            type={'solid'}
            title="Stacks In Turn"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onStacksInTurn}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => onStacks(false)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
        <CustomButton
            type={'solid'}
            title="Win"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onWin}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Update Total"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={updateTotalPotAmount}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Reset"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onReset}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const SeatsSpinUseCase = () => {
    const shiftSeats = async (seatId) => {
      points.shiftSeats(seatId, SeatShiftAnimationType.Orbiting)
    }
    return (
      <UseCase text="Should spin seats">
        <View style={styles.Column}>
          {Array(NUMBER_OF_SEATS - 1).fill(0).map((_, i) => (
            <CustomButton
            type={'solid'}
              key={`shift-${i}`}
              title={`${i + 1}`}
              titleStyle={styles.TableButtonTitle}
              style={styles.SpinButton}
              onPress={() => shiftSeats(i + 1)}
              containerStyle={styles.ButtonContainer}
            />
          ))}
        </View>
      </UseCase>)
  }

  const OpenCardsUseCase = () => {
    return (
      <UseCase text={'Should play card animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Flop"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(true, ALL_CARDS.slice(1, 4))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(false, ALL_CARDS.slice(1, 4))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Turn"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => {
              blocks.openCards.current.open(true, ALL_CARDS.slice(1, 5))
            }}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(false, ALL_CARDS.slice(1, 5))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="River"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(true, ALL_CARDS.slice(1, 6))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(false, ALL_CARDS.slice(1, 6))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Flop 2"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(true, ALL_CARDS.slice(1, 9))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(false, ALL_CARDS.slice(1, 9))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Turn 2"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(true, ALL_CARDS.slice(1, 10))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(false, ALL_CARDS.slice(1, 10))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="River 2"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(true, ALL_CARDS.slice(1, 11))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards.current.open(false, ALL_CARDS.slice(1, 11))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
            type={'solid'}
          title="Reset"
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => blocks.openCards.current.reset(true)}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const DealCardsUseCase = () => {
    const dealAndOpen = async (animation = true) => {
      const user = USERS.map((user, i) => ({
        ...user,
        cards: ALL_CARDS.slice(i * NUMBER_OF_CARDS, (i + 1) * NUMBER_OF_CARDS),
      }))
      await blocks.dealCards.current.dealCards(animation, user, 0, 'classic')
      await blocks.dealCards.current.openCards(animation, user, 0, 'classic')
    }
    const updateCards = () => {
      const types: DeckType[] = ['classic', 'bigFoot', 'fourColor', 'fullColor']

      const frontDeckType = types[Math.round(Math.random() * (types.length - 1))]
      const backDeckType = types[Math.round(Math.random() * (types.length - 1))]

      blocks.dealCards.current.updateCards(frontDeckType, backDeckType)
    }
    return (
      <UseCase text="Should play deal cards animation">
         <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Deal AND Open'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => dealAndOpen(true)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />

          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => dealAndOpen(false)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Reset'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards.current.reset(true)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards.current.reset(false)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Deal'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => {
              // blocks.dealCards.current.resetCards(false)
              blocks.dealCards.current.dealCards(
                true,
                USERS.map((user, i) => ({
                  ...user,
                  cards: ALL_CARDS.slice(i * NUMBER_OF_CARDS, (i + 1) * NUMBER_OF_CARDS),
                }),
                ),
                0, 'classic'
              )
            }}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />

          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards.current.dealCards(false, USERS, 0, 'classic')}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Open'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => {
              blocks.dealCards.current.openCards(
                true,
                USERS.map((user, i) => ({
                  ...user,
                  cards: ALL_CARDS.slice(i * NUMBER_OF_CARDS, (i + 1) * NUMBER_OF_CARDS),
                })),
                0, 'bigFoot'
              )
            }}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() =>
              blocks.dealCards.current.openCards(
                false,
                USERS.map((user, i) => ({
                  ...user,
                  cards: ALL_CARDS.slice(i * NUMBER_OF_CARDS, (i + 1) * NUMBER_OF_CARDS),
                })),
                0, 'classic'
              )
            }
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Dim'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards.current.dimCards(true, 0)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards.current.dimCards(false, 0)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Remove'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards.current.removeCards(true, 3)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards.current.removeCards(false, 3)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'updateCards'}
            titleStyle={styles.TableButtonTitle}
            onPress={updateCards}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>

      </UseCase>
    )
  }

  const DealerUseCase = () => {
    const dealerShow = (dealPositionId) => {
      blocks.dealer.current?.getByIndex().show(true, dealPositionId)
    }

    const dealerHide = () => {
      blocks.dealer.current?.getByIndex().hide(true)
    }

    return (
      <UseCase text={'Should play dealer animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Show"
            onPress={() => dealerShow(Math.round(Math.random() * 7))}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            onPress={() => dealerHide()}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const StatusesUseCase = () => {
    const [animate, setAnimate] = useState(true)
    const updateBorder = (clean = false) => {
      blocks.players.current.getAll().forEach((player) => {
        player.updateBorder(clean ? null : '#D39C36')
      })
    }

    const onNoteShow = () => {
      blocks.players.current.getByIndex(0).getStatus().setNoteVisibility(true, true)
    }
    const onNoteHide = () => {
      blocks.players.current.getByIndex(0).getStatus().setNoteVisibility(true, false)
    }

    const onToggleTurn = (status?: BlockPlayerTurnsBadge) => {
      blocks.players.current.getByIndex(0).getStatus().showPlayerTurn(animate, status)
    }

    const onToggleExtra = (status?: BlockPlayerTurnsBadge) => {
      blocks.players.current.getByIndex(0).getStatus().showPlayerTurn(animate, status)
    }

    const onShowBlackout = () => {
      blocks.players.current.getByIndex(0).getStatus().showBlackout(animate, true)
    }
    const onHideBlackout = () => {
      blocks.players.current.getByIndex(0).getStatus().showBlackout(animate, false)
    }
    const onShowSitOut = () => {
      blocks.players.current.getByIndex(0).getStatus().showSitout(animate, true)
    }

    const onHideSitOut = () => {
      blocks.players.current.getByIndex(0).getStatus().showSitout(animate, false)
    }
    return (
      <UseCase text={'Should Statuses animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
              title={animate ? 'Disable Animate' : 'Enable Animate'}
              onPress={() => setAnimate(!animate)}
              titleStyle={styles.TableButtonTitle}
              style={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
            <CustomButton
            type={'solid'}
              title="Fold"
              onPress={() => onToggleTurn('fold')}
              titleStyle={styles.TableButtonTitle}
              style={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
            <CustomButton
            type={'solid'}
              title="Call"
              onPress={() => onToggleTurn('call')}
              titleStyle={styles.TableButtonTitle}
              style={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
            <CustomButton
            type={'solid'}
              title="Raise"
              onPress={() => onToggleTurn('raise')}
              titleStyle={styles.TableButtonTitle}
              style={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
          </View>
          <View style={styles.Column}>
            <CustomButton
            type={'solid'}
              title="Check"
              onPress={() => onToggleTurn('check')}
              titleStyle={styles.TableButtonTitle}
              style={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
           <CustomButton
            type={'solid'}
            title="Straddle"
            onPress={() => onToggleTurn('straddle')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="All In"
            onPress={() => onToggleTurn('allin')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Waiting For Rebuy"
            onPress={() => onToggleTurn('waitingForRebuy')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
           <CustomButton
            type={'solid'}
            title="Waiting For Blinds"
            onPress={() => onToggleTurn('waitingForBlinds')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="SB"
            onPress={() => onToggleTurn('sb')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
           <CustomButton
            type={'solid'}
            title="BB"
            onPress={() => onToggleTurn('bb')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Muck"
            onPress={() => onToggleTurn('muck')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Turn Clean"
            onPress={() => onToggleTurn()}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Extra Time"
            onPress={() => onToggleExtra('extraTime')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Disconnected Time"
            onPress={() => onToggleExtra('disconnectedTime')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Extra Clean"
            onPress={() => onToggleExtra()}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Show Blackout"
            onPress={onShowBlackout}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide Blackout"
            onPress={onHideBlackout}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Show Sitout"
            onPress={onShowSitOut}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
           <CustomButton
            type={'solid'}
            title="Hide Sitout"
            onPress={onHideSitOut}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Note Show"
            onPress={onNoteShow}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Note Hide"
            onPress={onNoteHide}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Border Color"
            onPress={() => updateBorder()}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Clean"
            onPress={() => updateBorder(true)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const CardsHandStrengthUseCase = () => {
    const show = () => {
      points.seats.forEach(async (point, seatIndex) => {
        await blocks.dealCards.current.showPercentage(true, seatIndex, `${Math.round(Math.random() * 100)}%`, !!Math.round(Math.random() * 1))
      })
    }
    const hide = () => {
      blocks.dealCards.current.hidePercentage()
    }
    return (
      <UseCase text="Hand Strength Cards">
          <View style={styles.Column}>
            <CustomButton
            type={'solid'}
              title={'Percentage'}
              titleStyle={styles.TableButtonTitle}
              onPress={show}
              style={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
            <CustomButton
            type={'solid'}
              title={'Reset'}
              titleStyle={styles.TableButtonTitle}
              onPress={hide}
              style={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
          </View>
      </UseCase>
    )
  }

  const StatusUseCase = () => {
    const hide = (animation) => {
      blocks.status.current.getAll().forEach((status) => {
        status.hide(animation)
      })
    }

    const show = (animation) => {
      blocks.status.current.getAll().forEach((status) => {
        status.show(animation)
      })
    }

    const reset = (animation) => {
      blocks.status.current.getAll().forEach((status) => {
        status.reset(animation)
      })
    }

    return (
      <UseCase text={'Should play player animation'}>
        <View style={styles.Column}>
        <CustomButton
            type={'solid'}
            title="Show"
            onPress={() => show(true)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            onPress={() => hide(true)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Reset"
            onPress={() => reset(true)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const PlayerUseCase = () => {

    // const bountyChipShow = (animation) => {
    //   points.seats.forEach((_, seatIndex) => {
    //     const bountyChip = blocks.bountyChips.current.getByIndex(seatIndex)
    //     bountyChip.show(random(10, 1000), animation)
    //   })
    // }
    // const bountyChipHide = (animation) => {
    //   blocks.bountyChips.current.getAll().forEach((bountyChip) => {
    //     bountyChip.hide(animation)
    //   })
    // }

    const update = () => {
      blocks.players.current.getByIndex(0).getSeat().setType(true, RANDOM)
    }

    const hide = (animation) => {
      blocks.players.current.getAll().forEach(async (player) => {
        await player.getSeat().setVisibility(false, false)
        await Promise.all([
          player.setVisibility(true, false),
          player.getStatus().showBlackout(true, false)
        ])
        await player.getSeat().setVisibility(true, true)

      })
    }

    const show = (animation) => {
      blocks.players.current.getAll().forEach(async (player) => {
        await player.getSeat().setVisibility(true, false)
        await player.setVisibility(true, true)
      })
    }

    const playerRandom = () => {
      blocks.players.current.getAll().forEach((player) => {
        player.setAvatar(1)
        player.getBountyChip().show(true, random(10, 1000))
        player.setUsername(`User-${Math.round(Math.random() * 25)}`)
        player.setBalance(`${Math.round(Math.random() * 1000)}L`)
      })
    }

    const userReset = (animation) => {
      blocks.players.current.getAll().forEach((player) => {
        player.setVisibility(false, false)
        player.handStrength(animation, [])
      })
    }

    const bump = (animation) => {
      blocks.players.current.getAll().forEach((player) => {
        player.bump(true)
      })
    }

    const flip = (animation) => {
      blocks.players.current.getAll().forEach((player) => {
        player.flip(true)
      })
    }

    const winType = (animation) => {
      blocks.players.current.getAll().forEach((player) => {
        player.handStrength(animation, ['THREE OF A KIND', 'TWO PAIR'])
      })
    }

    useEffect(() => {
      if (blocks.players.current) {
        playerRandom()
        show(0)
      }
    }, [])

    return (
      <UseCase text={'Should play player animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Show"
            onPress={() => show(0)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            onPress={() => hide(0)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
         <CustomButton
            type={'solid'}
            title="Random Type"
            onPress={update}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="bump"
            onPress={() => bump(true)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="flip"
            onPress={() => flip(true)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
        <CustomButton
            type={'solid'}
            title="winType"
            onPress={() => winType(true)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Random"
            onPress={() => update()}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Reset"
            onPress={() => userReset(0)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const WinnerUseCase = () => {
    const winners = Array(3).fill(0).map((v, k) => k)
    const show = async (isWinTheButton) => {
      try {
        await Promise.all(
          winners.map(index => {
            return blocks.winner.current.getByIndex(index).show(true, index, '+88.88K', isWinTheButton)
          })
        )
      } catch (err) {
        console.log('winners show', err)
      }
    }
    const hide = async (animation) => {
      try {
        await Promise.all(
          winners.map(index => {
            return blocks.winner.current.getByIndex(index).hide(true)
          })
        )
      } catch (err) {
        console.log('winners hide', err)
      }
    }

    return (
      <UseCase text="Should play winner animation">
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Winner"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => show(false)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="The Button"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => show(true)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => hide(0)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const TimingUseCase = () => {

    const timing = (userPositionId = Math.round(Math.random() * 7)) => async () => {
      const seconds = 10000

      // setTimeout(() => {
      //   blocks.timing.current?.getByIndex().hide(true)
      // }, 1000)
      await blocks.timing.current?.getByIndex().show(true, userPositionId, seconds, () => {})

    }

    const timingExtra = () => async () => {
      const seconds = 1
      await blocks.timeExtra.current?.show(true, seconds)

      await blocks.timing.current?.getByIndex().show(
        true,
        0,
        5000,
        function(currentTime) {
          blocks.timeExtra?.current?.tick(currentTime)
        }
      )
    }

    const hide = async () => {
      await blocks.timing.current?.getByIndex().hide(true)
      await blocks.timeExtra.current?.hide(true)
    }

    const reset = async () => {
      await blocks.timing.current?.getByIndex().reset(true)
      await blocks.timeExtra.current?.hide(true)
    }

    return (
      <UseCase text={'Should play spinner animation'}>
        <View style={styles.Column}>
          {USERS.map((_, i) => (
            <CustomButton
            type={'solid'}
              key={`spin-${i}`}
              title={`${i}`}
              titleStyle={styles.TableButtonTitle}
              style={styles.SpinButton}
              onPress={timing(i)}
              containerStyle={styles.ButtonContainer}
            />
          ))}
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            key={`spin-extra`}
            title={'Extra'}
            titleStyle={styles.TableButtonTitle}
            style={styles.SpinButton}
            onPress={timingExtra()}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={hide}
            containerStyle={styles.ButtonContainer}
          />
           <CustomButton
            type={'solid'}
            title="Reset"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={reset}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const RitUseCase = () => {

    const show = () => {
      blocks.rit.current.show()
    }

    const hide = () => {
      blocks.rit.current.hide()
    }

    return (
      <UseCase text="Rit animation">
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Show"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => show()}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => hide()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const PlayerHandStrengthUseCase = () => {

    const show = () => {
      blocks.playerHandStrength.current.show(true, '10')
    }

    const hide = () => {
      blocks.playerHandStrength.current.hide(true)
    }

    return (
      <UseCase text="Player Hand Strength animation">
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Show"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => show()}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => hide()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const ChatsBubbleUseCase = () => {
    const show = (animation) => {
      points.seats.forEach((_, seatIndex) => {
        const bountyChip = blocks.chatBubble.current.getByIndex(seatIndex)
        bountyChip.show(animation, '123456789112345678')
      })
    }
    const hide = (animation) => {
      points.seats.forEach((_, seatIndex) => {
        blocks.chatBubble.current.getByIndex(seatIndex).hide(animation)
      })
    }

    return (
      <UseCase text="Chats Bubble animation">
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Show"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => show(true)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => hide(true)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const EmojiUseCase = () => {
    const show = () => {
      points.seats.forEach((_, seatIndex) => {
        blocks.emoji.current.getByIndex(seatIndex).show(seatIndex, false)
      })
    }
    const hide = () => {
      points.seats.forEach((_, seatIndex) => {
        blocks.emoji.current.getByIndex(seatIndex).hide()
      })
    }

    return (
      <UseCase text="Emoji animation">
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Show"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => show()}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => hide()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const ThrowObjectUseCase = () => {
    const show = (row, col, objectId) => {
      blocks.emoji.current.getByIndex(row).throw(col, objectId)
    }

    const hide = () => {
      points.seats.forEach((_, seatIndex) => {
        blocks.emoji.current.getByIndex(seatIndex).hide()
      })
    }

    return (
      <UseCase text="Throw Object animation">
        {points.seats.map((_, row) => (
          <View style={styles.Column} key={`throw-${row}`}>
            {points.seats.map(function(_, col) {
              return (row === col) ? null : (
                <CustomButton
            type={'solid'}
                  key={`throw-${row}-${col}`}
                  title={`${row}-${col}`}
                  titleStyle={styles.TableButtonTitle}
                  style={styles.SpinButton}
                  onPress={() => show(row, col, 100 + row)}
                  containerStyle={styles.ButtonContainer}
                  disabled={row === col}
                />
              )
            })}
          </View>
        ))}
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Hide"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => hide()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const ResetUseCase = () => {
    const onWin = async () => {
      const winnerInfo = SEAT_IDS.map((seatId) => ({ seatId, amount: 100 }))
      await blocks.bankChips.current?.isWait()
      await Promise.all([
        blocks.bankChips.current?.winChips(true, winnerInfo, () => {}),
        blocks.dealCards.current.bump(true, winnerInfo),
        Promise.all(winnerInfo.map(({ seatId }) => blocks.players.current?.getByIndex(seatId).bump()))
      ])

    }

    const onCollect = async (animation = true) => {
      blocks.userChips.current.collectChips(animation)
      blocks.bankChips.current.collectChips(true, SEAT_IDS.map((seatId) => ({ seatId })))

      onWin()
    }

    const reset = () => {
      Promise.all([
        blocks.openCards.current?.reset(true),
        blocks.rit.current?.reset(true),
      ])
    }

    const hide = () => {
      Promise.all(
        blocks.players.current.getAll().map((player) => Promise.all([
          player.setVisibility(false, false),
          player.getBountyChip().hide(false),
          player.getSeat().setVisibility(false, false),
          player.getSeat().setVisibility(true, true),
          player.getStatus().hide(),
        ]))
      )

      // .concat([
      //   blocks.winner.current.getByIndex(0).hide()
      // ])

    }
    return (
      <UseCase text="Reset animation">
        <View style={styles.Column}>
            <CustomButton
            type={'solid'}
            title="onCollect"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => onCollect()}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Reset"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => reset()}
            containerStyle={styles.ButtonContainer}
          />
         <CustomButton
            type={'solid'}
            title="hide"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => hide()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )

  }

  const TableBlocks = () => {
    return (
      <CustomImageBackground source={backgroundSource} style={styles.Table} >
        <CustomImage style={styles.TableBackground} source={imageSource} fadeDuration={0} />
        <BlockDealCards points={points} ref={blocks.dealCards} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockOpenCards ref={blocks.openCards} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockDealers ref={blocks.dealer} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>
        <BlockBankChips ref={blocks.bankChips} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockUserChips ref={blocks.userChips} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockTimeExtra ref={blocks.timeExtra} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockTimings ref={blocks.timing} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockWinners ref={blocks.winner} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockPlayers ref={blocks.players} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockRit ref={blocks.rit} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockPlayerHandStrength ref={blocks.playerHandStrength} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockChatsBubble ref={blocks.chatBubble} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockEmojis ref={blocks.emoji} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockDetails ref={blocks.details} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized}/>
        <BlockStatuses ref={blocks.status} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
         {tests.renderButtons()}
      </CustomImageBackground>
    )
  }

  return (
    ready && (
      <View style={styles.Container}>
        <TableBlocks />
        <View style={styles.Buttons}>
          <ScrollView>
            <WinnerUseCase/>
            <StatusUseCase/>
            <DealCardsUseCase/>
            <ChatsBubbleUseCase/>
            <StatusesUseCase/>
            <BankUseCase/>
            <ChipsUseCase/>
            <BankUseCase/>
            <TimingUseCase/>
            <DealerUseCase/>
            <OpenCardsUseCase/>
            <PlayerUseCase/>
            <ResetUseCase/>
            <CardsHandStrengthUseCase/>
            <PlayerHandStrengthUseCase/>
            <RitUseCase/>
            <SeatsSpinUseCase/>
            <EmojiUseCase/>
            <ThrowObjectUseCase/>
          </ScrollView>
        </View>
      </View>
    )
  )
}
