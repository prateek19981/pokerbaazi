import { useStores } from '@models'
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'

import { CustomButton, CustomImage, CustomImageBackground } from '@components'
import { AudioPlayer, SoundType } from '@utils'
import { DeckType, AllCards } from '@assets'
import { ACTIVE_AVATAR } from '@constants'
import { SeatType } from '../../../app/screens/poker-tables/poker-table-view/blocks/block-player/seat-buttons/seat-buttons.assets.ts'

import { UseCase } from '../../views'
import { SeatShiftAnimationType, useGamePoints } from '../../../app/screens/poker-tables/poker-table-view/import/use-game-points'
import { assets } from '../../../app/screens/poker-tables/poker-table-view/poker-table-view.assets'
import { DURATION_BLOCKS } from '../../../app/screens/poker-tables/poker-table-view/poker-table-view.config'
import { useGameTests } from '../../../app/screens/poker-tables/poker-table-view/import/use-game-tests'
import { styles } from './table-animations.styles'

import {
  BlockBankChips,
  BlockBankChipsRef,
  BlockChatsBubble,
  BlockChatsBubbleRef,
  BlockDealCards,
  BlockDealCardsRef,
  BlockDealers,
  BlockDealersRef,
  BlockEmojis,
  BlockEmojisRef,
  BlockOpenCards,
  BlockOpenCardsRef,
  BlockPlayers,
  BlockPlayersRef,
  BlockPlayerTurnsBadge,
  BlockRit,
  BlockRitRef,
  BlockTimeExtra,
  BlockTimeExtraRef,
  BlockTimings,
  BlockTimingsRef,
  BlockUserChips,
  BlockUserChipsRef,
  BlockWinners,
  BlockWinnersRef,
} from '../../../app/screens/poker-tables/poker-table-view/blocks'

const play = (sound: SoundType, force = false) => {
  AudioPlayer.playSound(sound, force)
}

interface GameBlocks {
  dealCards: React.MutableRefObject<BlockDealCardsRef | null>,
  bankChips: React.MutableRefObject<BlockBankChipsRef | null>,
  userChips: React.MutableRefObject<BlockUserChipsRef | null>,
  openCards: React.MutableRefObject<BlockOpenCardsRef | null>,
  dealer: React.MutableRefObject<BlockDealersRef | null>,
  winner: React.MutableRefObject<BlockWinnersRef | null>,
  timing: React.MutableRefObject<BlockTimingsRef | null>,
  timeExtra: React.MutableRefObject<BlockTimeExtraRef | null>,
  players: React.MutableRefObject<BlockPlayersRef | null>,
  rit: React.MutableRefObject<BlockRitRef | null>,
  chatBubble: React.MutableRefObject<BlockChatsBubbleRef | null>,
  emoji: React.MutableRefObject<BlockEmojisRef | null>,
}

const getRandomNumber = (min: number, max: number, decimal = false) => {
  if (decimal) {
    return Number((Math.random() * (max - min) + min).toFixed(2))
  }
  return Math.floor(Math.random() * (max - min)) + min
}

const TableDebugButtons = ({ points, blocks }) => {
  const store = useStores()
  const tests = useGameTests(points, blocks, null, undefined)
  if (store.DebuggerStore.gameTableDebugEnabled) {
    return tests.renderButtons()
  }
  return null
}

interface INewTableAnimationStory {
  route?: {
    params?: {
      numberOfCards?: number
      numberOfSeats?: number
    }
  }
}

export const TableAnimationStory = (props: INewTableAnimationStory) => {
  const blocksNotInitialized = useSharedValue(true, true)

  const { numberOfCards = 2, numberOfSeats = 6 } = props.route?.params || { numberOfCards: 2, numberOfSeats: 8 }

  const { NUMBER_OF_SEATS = 6, NUMBER_OF_CARDS = 2, PERIMETER_POINTS_COUNT, TABLE_DESK_TYPE, USERS, SEAT_IDS } = useMemo(() => {
    const NUMBER_OF_SEATS = numberOfSeats
    const NUMBER_OF_CARDS = numberOfCards
    const PERIMETER_POINTS_COUNT = 100

    const TABLE_DESK_TYPE = 'classic'

    const SEAT_IDS = Array(NUMBER_OF_SEATS)
      .fill(0)
      .map((_, i) => i)

    const USER_INFO = {
      avatarId: 1,
      cards: ['CB', 'CB'],
      level: 'SOLDIER',
      seatId: 1,
      stake: 28.46,
      state: 'waitingForBlinds',
      userId: 1631253,
      username: 'user871'
    }

    const DISABLED_SEAT: number[] = []

    const USERS = SEAT_IDS.map((seatId) => Object.assign({}, USER_INFO, { stake: seatId, seatId })).filter(
      (user) => !DISABLED_SEAT.includes(user.seatId)
    )

    return { NUMBER_OF_SEATS, NUMBER_OF_CARDS, PERIMETER_POINTS_COUNT, TABLE_DESK_TYPE, USERS, SEAT_IDS }
  }, [numberOfCards, numberOfSeats])

  const points = useGamePoints('demo-table', NUMBER_OF_SEATS, NUMBER_OF_CARDS, PERIMETER_POINTS_COUNT)

  const [ready, setReady] = useState(false)

  const imageSource = assets.Desk[TABLE_DESK_TYPE]
  const backgroundSource = assets.Background[TABLE_DESK_TYPE]

  const blocks: GameBlocks = {
    dealCards: useRef(null),
    bankChips: useRef(null),
    userChips: useRef(null),
    openCards: useRef(null),
    dealer: useRef(null),
    winner: useRef(null),
    timing: useRef(null),
    timeExtra: useRef(null),
    players: useRef(null),
    rit: useRef(null),
    chatBubble: useRef(null),
    emoji: useRef(null)
  }

  useEffect(() => {
    if (!ready) {
      // points.initialize(NUMBER_OF_SEATS, NUMBER_OF_CARDS, 500)
      // points.shiftSeats(0)

      setReady(true)
    }
  }, [points, ready])

  const ChipsUseCase = () => {
    const onBet = () => {
      blocks.userChips?.current?.betChips([
        {
          seatId: 0,
          amount: '25,000'
        },
        {
          seatId: 1,
          amount: '25,000'
        },
        {
          seatId: 2,
          amount: '25,000'
        },
        {
          seatId: 3,
          amount: '25,000'
        },
        {
          seatId: 4,
          amount: '25,000'
        },
        {
          seatId: 5,
          amount: '25,000'
        },
        {
          seatId: 6,
          amount: '25,000'
        },
        {
          seatId: 7,
          amount: '25,000'
        }
      ])
    }

    const onCollect = () => async () => {
      blocks.userChips?.current?.collectChips()
    }

    return (
      <UseCase text={'Should play bet chips animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Bet"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onBet}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Update"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onBet}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onBet}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Collect"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onCollect}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onCollect}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const BankUseCase = () => {
    const timerIds = useRef<NodeJS.Timeout[]>([])

    const onWin = () => {
      const seatIds = [0, 2]
      blocks.bankChips.current?.winChips(true, seatIds, play, 'chipDistribution')
      seatIds.forEach((seatId) => {
        blocks.winner?.current?.getByIndex(seatId)?.show(true, seatId, '11,500', false)
      })
    }

    const onStacks = (pots = ['85.52K', '85.52K']) => {
      blocks.bankChips.current?.updatePotsAmounts(pots)
    }

    const onStacksInTurn = () => {
      timerIds.current.forEach((id) => clearTimeout(id))
      Array(14)
        .fill(0)
        .forEach((_, id) => {
          const timerId = setTimeout(() => {
            const pots = Array(Math.min(id, 7))
              .fill(0)
              .map((_, i) => String(Math.round((i + 1) * 10.7)))
            blocks.bankChips.current?.updatePotsAmounts(pots)
          }, id * 1000)
          timerIds.current.push(timerId)
        })
    }

    const onReset = () => {
      timerIds.current.forEach((id) => clearTimeout(id))
      blocks.bankChips?.current?.reset()
    }

    const updateTotalPotAmount = () => {
      blocks.bankChips?.current?.updateTotalPotAmount(String(Math.round(Math.random() * 1000)))
    }

    return (
      <UseCase text={'Should play bet chips animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Stacks"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => onStacks(['85.52K', '85.52K'])}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Stacks"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => onStacks(['85.52K'])}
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
            onPress={() => onStacks([])}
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
    const shiftSeats = (seatId: number) => {
      points.shiftSeats(seatId, SeatShiftAnimationType.Orbiting)
    }
    return (
      <UseCase text="Should spin seats">
        <View style={styles.Column}>
          {Array(NUMBER_OF_SEATS - 1)
            .fill(0)
            .map((_, i) => (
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
      </UseCase>
    )
  }

  const OpenCardsUseCase = () => {
    return (
      <UseCase text={'Should play card animation'}>
        <CustomButton
          type={'solid'}
          title="Reset"
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => blocks.openCards?.current?.reset(true)}
          containerStyle={styles.ButtonContainer}
        />
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Flop"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(true, AllCards.slice(1, 4))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(false, AllCards.slice(1, 4))}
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
              blocks.openCards?.current?.open(true, AllCards.slice(1, 5))
            }}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(false, AllCards.slice(1, 5))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="River"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(true, AllCards.slice(1, 6))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(false, AllCards.slice(1, 6))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Flop 2"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(true, AllCards.slice(1, 9))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(false, AllCards.slice(1, 9))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Turn 2"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(true, AllCards.slice(1, 10))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(false, AllCards.slice(1, 10))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="River 2"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(true, AllCards.slice(1, 11))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="NULL"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => blocks.openCards?.current?.open(false, AllCards.slice(1, 11))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const getRandomCard = () => {
    const rank = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
    const suit = ['H', 'S', 'C', 'D']

    const randomRank = rank[Math.floor(Math.random() * rank.length)]
    const randomSuit = suit[Math.floor(Math.random() * suit.length)]

    return `${randomRank}${randomSuit}`
  }

  const DealCardsUseCase = () => {
    const dealCards = async (animation = true) => {
      const users = USERS.map((user) => ({
        ...user,
        cards: Array(NUMBER_OF_CARDS).fill('AS')
      }))
      await blocks.dealCards?.current?.dealCards(animation, users, 0, 'classic', 'classic')
    }

    const openCards = async (animation = true, seatIds = [0, 1, 2, 3, 4, 5, 6, 7]) => {
      const users = USERS.map((user, index) => {
        const cards = Array(NUMBER_OF_CARDS).fill(seatIds.includes(index) ? 'AS' : 'CB')
        return {
          ...user,
          cards
        }
      })

      await blocks.dealCards?.current?.openCards(animation, users, 0, 'classic' as DeckType, 'classic' as DeckType, true, true)
    }

    const dealAndOpen = async (animation = true) => {
      await dealCards(animation)
      await openCards(animation)
    }
    const updateCards = () => {
      const types: DeckType[] = ['classic', 'bigFoot', 'fourColor', 'fullColor']

      const frontDeckType = types[Math.round(Math.random() * (types.length - 1))]
      const backDeckType = types[Math.round(Math.random() * (types.length - 1))]

      blocks.dealCards?.current?.updateCards(frontDeckType, backDeckType)
    }

    const showCard = async (animation = true, cards = [{ index: '0', card: '4C' }]) => {
      await blocks.dealCards?.current?.showCards(animation, { seatId: 0, cards }, 0, 'classic' as DeckType, 'classic' as DeckType)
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
            onPress={() => blocks.dealCards?.current?.reset()}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards?.current?.reset()}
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
              const cards: string[] = []
              for (let i = 0; i < NUMBER_OF_CARDS; i++) {
                cards.push(getRandomCard())
              }
              blocks.dealCards?.current?.dealCards(
                true,
                USERS.map((user, i) => ({
                  ...user,
                  cards: AllCards.slice(i * NUMBER_OF_CARDS, (i + 1) * NUMBER_OF_CARDS)
                })),
                0,
                'classic',
                'classic'
              )
            }}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />

          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards?.current?.dealCards(false, USERS, 0, 'classic', 'classic')}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Open'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => openCards(true, [0, 1, 2, 4])}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => openCards(false, [1, 2, 4])}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Dim'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards?.current?.dimCards(true, 0)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards?.current?.dimCards(false, 0)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Remove'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards?.current?.removeCards(true, 3)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'NULL'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => blocks.dealCards?.current?.removeCards(false, 3)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Show Card 1'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => showCard(true, [{ index: '0', card: '4C' }])}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'Show Card 2'}
            titleStyle={styles.TableButtonTitle}
            onPress={() =>
              showCard(true, [
                { index: '0', card: '4C' },
                { index: '1', card: 'TD' }
              ])
            }
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'Show Card Random'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => showCard(true, [{ index: String(getRandomNumber(0, numberOfCards)), card: '9S' }])}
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
    const dealerShow = (dealPositionId: number) => {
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
      blocks.players?.current?.getAll().forEach((player) => {
        player.updateBorder(clean ? null : '#D39C36')
      })
    }

    const onNoteShow = () => {
      blocks.players?.current?.getByIndex(0)?.getStatus()?.setNoteVisibility(true)
    }
    const onNoteHide = () => {
      blocks.players?.current?.getByIndex(0)?.getStatus()?.setNoteVisibility(false)
    }

    const onToggleTurn = (status: BlockPlayerTurnsBadge) => {
      blocks.players?.current?.getByIndex(0)?.getStatus()?.showPlayerTurn(status)
    }

    const onToggleExtra = (status: BlockPlayerTurnsBadge) => {
      blocks.players?.current?.getByIndex(0)?.getStatus()?.showPlayerTurn(status)
    }

    const onShowBlackout = () => {
      blocks.players?.current?.getByIndex(0)?.getStatus()?.showBlackout(true)
    }
    const onHideBlackout = () => {
      blocks.players?.current?.getByIndex(0)?.getStatus()?.showBlackout(false)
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
            onPress={() => onToggleTurn('none')}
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
            onPress={() => onToggleExtra('none')}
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
      points.seats.forEach(async (_, seatIndex) => {
        const tieOuts = getRandomNumber(-2, 10, false)
        const winOuts = getRandomNumber(-2, 10, false)
        blocks.dealCards?.current?.showPercentage(seatIndex, getRandomNumber(0, 100, true), !!Math.round(Math.random()), winOuts, tieOuts, seatIndex === 0)
      })
    }
    const hide = () => {
      blocks.dealCards?.current?.hidePercentage()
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
      blocks.players?.current?.getByIndex(0)?.getSeat()?.setType(SeatType.Reserved)
    }

    const hide = () => {
      blocks.players?.current?.getAll().forEach((player) => {
        player.setVisibility(false)
        player.getStatus().showBlackout(false)
      })
    }

    const show = () => {
      blocks.players?.current?.getAll().forEach(async (player) => {
        player.setVisibility(true)
      })
    }

    const playerRandom = () => {
      blocks.players?.current?.getAll().forEach((player, index) => {
        player.setAvatar(index + 1, ACTIVE_AVATAR.INTERNAL)
        // player.getBountyChip().show('888.88')
        player.setUsername(`User-${index}`)
        player.setBalance(`${Math.round(Math.random() * 1000)}L`)
      })
    }

    const userReset = () => {
      blocks.players?.current?.getAll().forEach((player) => {
        player.setVisibility(false)
        player.handStrength([])
      })
    }

    const flip = () => {
      blocks.players?.current?.getAll().forEach((player) => {
        player.flip()
      })
    }

    const winType = () => {
      blocks.players?.current?.getAll().forEach((player) => {
        player.handStrength(['THREE OF A KIND', 'TWO PAIR'])
      })
    }

    useEffect(() => {
      if (blocks.players?.current) {
        playerRandom()
        show()
      }
    }, [])

    return (
      <UseCase text={'Should play player animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="Show"
            onPress={show}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title="Hide"
            onPress={hide}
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
            title="flip"
            onPress={flip}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="winType"
            onPress={winType}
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
            onPress={userReset}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const WinnerUseCase = () => {
    const winners = Array(3)
      .fill(0)
      .map((_, k) => k)
    const show = (isWinTheButton: boolean) => {
      try {
        winners.forEach((index) => {
          blocks.winner?.current?.getByIndex(index).show(true, index, '+32,750', isWinTheButton)
        })
      } catch (err) {
        console.log('winners show', err)
      }
    }
    const hide = () => {
      try {
        winners.forEach((index) => {
          blocks.winner?.current?.getByIndex(index).hide(true)
        })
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
            onPress={hide}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const TimingUseCase = () => {
    const timing =
      (userPositionId = Math.round(Math.random() * 7)) =>
      () => {
        const seconds = 10000
        blocks.timing.current?.show(userPositionId, seconds, () => {})
      }

    const timingExtra = () => async () => {
      const seconds = 1
      await blocks.timeExtra.current?.show(true, seconds)

      blocks.timing.current?.show(0, 5000, function (currentTime) {
        blocks.timeExtra?.current?.tick(currentTime, 5)
      })
    }

    const hide = async () => {
      blocks.timing.current?.hide()
      await blocks.timeExtra.current?.hide(true)
    }

    const reset = async () => {
      blocks.timing.current?.hide()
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
      blocks.rit?.current?.show()
    }

    const hide = () => {
      blocks.rit?.current?.hide()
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

  const ChatsBubbleUseCase = () => {
    const show = (animate: boolean) => {
      const messages = ['Hello', 'Hello guys, How is everyone doing today ?']
      points.seats.forEach((_, seatIndex) => {
        const bountyChip = blocks.chatBubble?.current?.getByIndex(seatIndex)
        bountyChip?.show(animate, messages[seatIndex % 2])
      })
    }
    const hide = () => {
      points.seats.forEach((_, seatIndex) => {
        blocks.chatBubble?.current?.getByIndex(seatIndex).hide()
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
            onPress={() => hide()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const EmojiUseCase = () => {
    const show = () => {
      points.seats.forEach((_, seatIndex) => {
        blocks.emoji?.current?.getByIndex(seatIndex).showEmoji(5, false)
      })
    }
    const hide = () => {
      points.seats.forEach((_, seatIndex) => {
        blocks.emoji?.current?.getByIndex(seatIndex).reset()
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
    const show = (row: number, col: number, objectId: number) => {
      blocks.emoji?.current?.getByIndex(row).throwEmoji(col, objectId)
    }

    const hide = () => {
      points.seats.forEach((_, seatIndex) => {
        blocks.emoji?.current?.getByIndex(seatIndex).reset()
      })
    }

    return (
      <UseCase text="Throw Object animation">
        {points.seats.map((_, row) => (
          <View style={styles.Column} key={`throw-${row}`}>
            {points.seats.map(function (_, col) {
              return row === col ? null : (
                <CustomButton
                  type={'solid'}
                  key={`throw-${row}-${col}`}
                  title={`${row}-${col}`}
                  titleStyle={styles.TableButtonTitle}
                  style={styles.SpinButton}
                  onPress={() => show(row, col, 101)}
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
    const onWin = () => {
      blocks.bankChips.current?.winChips(true, SEAT_IDS, () => {}, 'chipDistribution')
    }

    const onCollect = () => {
      blocks.userChips?.current?.collectChips()
      onWin()
    }

    const reset = () => {
      Promise.all([blocks.openCards?.current?.reset(true), blocks.rit?.current?.reset(true)])
    }

    const hide = () => {
      blocks.players?.current?.getAll().forEach((player) => {
        player.setVisibility(false)
        player.getBountyChip().hide()
        player.getStatus().hide()
      })
    }

    return (
      <UseCase text="Reset animation">
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title="onCollect"
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={onCollect}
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

  const onCardPress = async (seatId: number, showCardDetails: any): Promise<boolean> => {
    console.log('onCardPress', seatId, showCardDetails)
    return true
  }

  const TableBlocks = () => {
    return (
      <CustomImageBackground source={backgroundSource} style={styles.Table}>
        <CustomImage style={styles.TableBackground} source={imageSource} />
        <BlockDealCards points={points} ref={blocks.dealCards} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} onCardPress={onCardPress} />
        <BlockOpenCards ref={blocks.openCards} blocksNotInitialized={blocksNotInitialized} />
        <BlockDealers ref={blocks.dealer} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockBankChips ref={blocks.bankChips} points={points} />
        <BlockUserChips ref={blocks.userChips} points={points} blocksNotInitialized={blocksNotInitialized} />
        <BlockTimeExtra ref={blocks.timeExtra} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockTimings ref={blocks.timing} points={points} blocksNotInitialized={blocksNotInitialized} />
        <BlockWinners ref={blocks.winner} points={points} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockPlayers ref={blocks.players} points={points} blocksNotInitialized={blocksNotInitialized} />
        <BlockRit ref={blocks.rit} duration={DURATION_BLOCKS} blocksNotInitialized={blocksNotInitialized} />
        <BlockChatsBubble ref={blocks.chatBubble} points={points} blocksNotInitialized={blocksNotInitialized} />
        <BlockEmojis ref={blocks.emoji} points={points} blocksNotInitialized={blocksNotInitialized} />
        {/*<TableDebugButtons blocks={blocks} points={points} />*/}
      </CustomImageBackground>
    )
  }

  return (
    ready && (
      <View style={styles.Container}>
        <TableBlocks />
        <View style={styles.Buttons}>
          <ScrollView>
            <CardsHandStrengthUseCase/>
            <DealCardsUseCase/>
            <OpenCardsUseCase/>
            <EmojiUseCase/>
            <ThrowObjectUseCase/>
            <BankUseCase />
            <PlayerUseCase />
            <StatusesUseCase />
            <ChipsUseCase/>
            <WinnerUseCase />
            <ChatsBubbleUseCase />
            <RitUseCase />
            <TimingUseCase />
            <DealerUseCase />
            <ResetUseCase />
            <SeatsSpinUseCase />
          </ScrollView>
        </View>
      </View>
    )
  )
}
