import React, { JSX, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ScrollView, View } from 'react-native'
import { useSharedValue } from 'react-native-reanimated'

import { CustomButton, CustomImage, CustomImageBackground } from '@components'
import { AudioPlayer, delay, SoundType } from '@utils'
import { DeckType, AllCards, CardType } from '@assets'
import { ACTIVE_AVATAR } from '@constants'
import { SeatType } from '../../../app/screens/poker-tables/poker-table-view/blocks/block-player/seat-buttons/seat-buttons.assets.ts'

import { UseCase } from '../../views'
import { SeatShiftAnimationType, useGamePoints } from '../../../app/screens/poker-tables/poker-table-view/import/use-game-points'
import { assets } from '../../../app/screens/poker-tables/poker-table-view/poker-table-view.assets'
import { DURATION_BLOCKS } from '../../../app/screens/poker-tables/poker-table-view/poker-table-view.config'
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
  BlockOpenCardsRef, BlockPlayerRef,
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
  BlockWinnersRef
} from '../../../app/screens/poker-tables/poker-table-view/blocks'

const play = (sound: SoundType, force = false): void => {
  AudioPlayer.playSound(sound, force)
}

interface GameBlocks {
  dealCards: React.MutableRefObject<BlockDealCardsRef | null>
  bankChips: React.MutableRefObject<BlockBankChipsRef | null>
  userChips: React.MutableRefObject<BlockUserChipsRef | null>
  openCards: React.MutableRefObject<BlockOpenCardsRef | null>
  dealer: React.MutableRefObject<BlockDealersRef | null>
  winner: React.MutableRefObject<BlockWinnersRef | null>
  timing: React.MutableRefObject<BlockTimingsRef | null>
  timeExtra: React.MutableRefObject<BlockTimeExtraRef | null>
  players: React.MutableRefObject<BlockPlayersRef | null>
  rit: React.MutableRefObject<BlockRitRef | null>
  chatBubble: React.MutableRefObject<BlockChatsBubbleRef | null>
  emoji: React.MutableRefObject<BlockEmojisRef | null>
}

const getRandomNumber = (min: number, max: number, decimal = false): number => {
  if (decimal) {
    return Number((Math.random() * (max - min) + min).toFixed(2))
  }
  return Math.floor(Math.random() * (max - min)) + min
}

// const TableDebugButtons = ({ points, blocks }): JSX.Element | null => {
//   const store = useStores()
//   const tests = useGameTests(points, blocks, null, undefined)
//   if (store.DebuggerStore.gameTableDebugEnabled) {
//     return tests.renderButtons()
//   }
//   return null
// }

interface INewTableAnimationStory {
  route?: {
    params?: {
      numberOfCards?: number
      numberOfSeats?: number
    }
  }
}

const ChipsUseCase = ({ blocks }): JSX.Element => {
  const onBet = (): void => {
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

  const onCollect = () => async (): Promise<void> => {
    await blocks.userChips?.current?.collectChips()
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

const BankUseCase = ({blocks}): JSX.Element => {
  const timerIds = useRef<Timeout[]>([])

  const onWin = (): void => {
    const seatIds = [0, 2]
    blocks.bankChips.current?.winChips(true, seatIds, play, 'chipDistribution')
    seatIds.forEach((seatId) => {
      blocks.winner?.current?.getByIndex(seatId)?.show(true, seatId, '11,500', false)
    })
  }

  const onStacks = (pots = ['85.52K', '85.52K']): void => {
    blocks.bankChips.current?.updatePotsAmounts(pots)
  }

  const onStacksInTurn = (): void => {
    timerIds.current.forEach((id: Timeout) => {
      if (id) {
        clearTimeout(id)
      }
    })
    Array(14)
      .fill(0)
      .forEach((_stake, id) => {
        const timerId: Timeout = setTimeout(() => {
          const pots = Array(Math.min(id, 7))
            .fill(0)
            .map((_pot: ObjectType, i: number) => String(Math.round((i + 1) * 10.7)))
          blocks.bankChips.current?.updatePotsAmounts(pots)
        }, id * 1000)
        timerIds.current.push(timerId)
      })
  }

  const onReset = (): void => {
    timerIds.current.forEach((id: Timeout) => {
      if (id) {
        clearTimeout(id)
      }
    })
    blocks.bankChips?.current?.reset()
  }

  const updateTotalPotAmount = (): void => {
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
          onPress={() => onStacks(['85.52K', '85.52K', '85.52K'])}
          containerStyle={styles.ButtonContainer}
        />
        <CustomButton
          type={'solid'}
          title="Stacks"
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => onStacks(['85.52K', '85.52K', '85.52K', '85.52K'])}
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

const ResetUseCase = ({blocks, SEAT_IDS}): JSX.Element => {
  const onWin = (): void => {
    blocks.bankChips.current?.winChips(true, SEAT_IDS, () => {console.log('ResetUseCase::onWin')}, 'chipDistribution')
  }

  const onCollect = (): void => {
    blocks.userChips?.current?.collectChips()
    onWin()
  }

  const reset = (): void => {
    Promise.all([blocks.openCards?.current?.reset(true), blocks.rit?.current?.reset(true)])
  }

  const hide = (): void => {
    blocks.players?.current?.getAll().forEach((player: BlockPlayerRef) => {
      player.setVisibility(false)
      player.getBountyChip()?.hide()
      player.getStatus()?.hide()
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

const TimingUseCase = ({ blocks, USERS }): JSX.Element => {
  const timing =
    (userPositionId = Math.round(Math.random() * 7)) => (): void => {
      const seconds = 10000
      blocks.timing.current?.show(userPositionId, seconds, () => { console.log('timing') })
    }

  const timingExtra = () => async (): Promise<void> => {
    const seconds = 1
    await blocks.timeExtra.current?.show(true, seconds)

    blocks.timing.current?.show(0, 5000, (currentTime: number) => {
      blocks.timeExtra?.current?.tick(currentTime, 5)
    })
  }

  const hide = async (): Promise<void> => {
    blocks.timing.current?.hide()
    await blocks.timeExtra.current?.hide(true)
  }

  const reset = async (): Promise<void> => {
    blocks.timing.current?.hide()
    await blocks.timeExtra.current?.hide(true)
  }

  return (
    <UseCase text={'Should play spinner animation'}>
      <View style={styles.Column}>
        {USERS.map((_: ObjectType, i: number) => (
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
          key={'spin-extra'}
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

const RitUseCase = ({ blocks }): JSX.Element => {
  const show = (): void => {
    blocks.rit?.current?.show()
  }

  const hide = (): void => {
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

const ChatsBubbleUseCase = ({ points, blocks }): JSX.Element => {
  const show = (animate: boolean): void => {
    const messages = ['Hello', 'Hello guys, How is everyone doing today ?']
    points.seats.forEach((_: SeatType, seatIndex: number) => {
      const bountyChip = blocks.chatBubble?.current?.getByIndex(seatIndex)
      bountyChip?.show(animate, messages[seatIndex % 2])
    })
  }
  const hide = (): void => {
    points.seats.forEach((_: SeatType, seatIndex: number) => {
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

const EmojiUseCase = ({ points, blocks }): JSX.Element => {
  const show = (): void => {
    points.seats.forEach((_: SeatType, seatIndex: number) => {
      blocks.emoji?.current?.getByIndex(seatIndex).showEmoji(5, false)
    })
  }
  const hide = (): void => {
    points.seats.forEach((_: SeatType, seatIndex: number) => {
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

const ThrowObjectUseCase = ({ points, blocks}): JSX.Element => {
  const show = (row: number, col: number, objectId: number): void => {
    blocks.emoji?.current?.getByIndex(row).throwEmoji(col, objectId)
  }

  const hide = (): void => {
    points.seats.forEach((_: ObjectType, seatIndex: number) => {
      blocks.emoji?.current?.getByIndex(seatIndex).reset()
    })
  }

  return (
    <UseCase text="Throw Object animation">
      {points.seats.map((_row: ObjectType, row: number) => (
        <View style={styles.Column} key={`throw-${row}`}>
          {points.seats.map((_col: ObjectType, col: number) => row === col
            ? null
            : (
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
            ))}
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

const SeatsSpinUseCase = ({ points, numberOfSeats }): JSX.Element => {

  const shiftSeats = (seatId: number): void => {
    points.shiftSeats(seatId, SeatShiftAnimationType.Orbiting)
  }

  return (
    <UseCase text="Should spin seats">
      <View style={styles.Column}>
        {Array(numberOfSeats - 1)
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

const OpenCardsUseCase = ({ blocks }): JSX.Element => (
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

const getRandomCard = (): CardType => {
  const rank = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A']
  const suit = ['H', 'S', 'C', 'D']

  const randomRank = rank[Math.floor(Math.random() * rank.length)]
  const randomSuit = suit[Math.floor(Math.random() * suit.length)]

  return `${randomRank}${randomSuit}` as CardType
}

const DealCardsUseCase = ({ blocks, USERS, numberOfCards }): JSX.Element => {
  const dealCards = async (animation: boolean): Promise<void> => {
    const users = USERS.map((user: ObjectType) => {
      const cards: Array<CardType> = []
      if (!cards.length) {
        for (let i = 0; i < numberOfCards; i++) {
          cards.push(getRandomCard())
        }
      }
      return {
        ...user,
        cards
      }
    })
    await blocks.dealCards?.current?.dealCards(animation, 0, 'classic', 'classic', users)
  }

  const openCards = async (animation: boolean, seatIds: Array<number> = [0, 1, 2, 3, 4, 5, 6, 7]): Promise<void> => {
    const users = USERS.map((user: ObjectType, index: number) => {
      const cards: Array<CardType> = []
      if (!cards.length) {
        for (let i = 0; i < numberOfCards; i++) {
          cards.push(seatIds.includes(index) ? getRandomCard() : 'CB')
        }
      }
      return { ...user, cards }
    })

    await blocks.dealCards?.current?.openCards('classic' as DeckType, 'classic' as DeckType, true, true, animation, users, -1)
  }

  const dealAndOpen = async (animation = true): Promise<void> => {
    await dealCards(animation)
    await openCards(animation)
  }
  const updateCards = (): void => {
    const types: DeckType[] = ['classic', 'bigFoot', 'fourColor', 'fullColor']

    const frontDeckType = types[Math.round(Math.random() * (types.length - 1))]
    const backDeckType = types[Math.round(Math.random() * (types.length - 1))]

    blocks.dealCards?.current?.updateCards(frontDeckType, backDeckType)
  }

  const showCard = async (animation = true, cards = [{ index: '0', card: '4C' }]): Promise<void> => {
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
            for (let i = 0; i < numberOfCards; i++) {
              cards.push(getRandomCard())
            }
            blocks.dealCards?.current?.dealCards(
              true,
              USERS.map((user: ObjectType, i: number) => ({
                ...user,
                cards: AllCards.slice(i * numberOfCards, (i + 1) * numberOfCards)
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

const DealerUseCase = ({blocks}): JSX.Element => {
  const dealerShow = (dealPositionId: number): void => {
    blocks.dealer.current?.getByIndex().show(true, dealPositionId)
  }

  const dealerHide = (): void => {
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

const StatusesUseCase = ({blocks}): JSX.Element => {
  const [animate, setAnimate] = useState(true)

  const updateBorder = (clean = false): void => {
    blocks.players?.current?.getAll().forEach((player: BlockPlayerRef) => player.updateBorder(clean ? null : '#D39C36'))
  }
  const onNoteShow = (): void => {
    blocks.players?.current?.getByIndex(0)?.getStatus()?.setNoteVisibility(true)
  }
  const onNoteHide = (): void => {
    blocks.players?.current?.getByIndex(0)?.getStatus()?.setNoteVisibility(false)
  }
  const onToggleTurn = (status: BlockPlayerTurnsBadge): void => {
    blocks.players?.current?.getByIndex(0)?.getStatus()?.showPlayerTurn(status)
  }

  const onToggleExtra = (status: BlockPlayerTurnsBadge): void => {
    blocks.players?.current?.getByIndex(0)?.getStatus()?.showPlayerTurn(status)
  }

  const onShowBlackout = (): void => {
    blocks.players?.current?.getByIndex(0)?.getStatus()?.showBlackout(true)
  }
  const onHideBlackout = (): void => {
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

const CardsHandStrengthUseCase = ({ points, blocks }): JSX.Element => {

  const show = (): void => {
    points.seats.forEach((_: ObjectType, seatIndex: number) => {
      const tieOuts = getRandomNumber(-2, 10, false)
      const winOuts = getRandomNumber(-2, 10, false)
      blocks.dealCards?.current?.showPercentage(seatIndex, getRandomNumber(0, 100, true), !!Math.round(Math.random()), winOuts, tieOuts, seatIndex === 0)
    })
  }
  const hide = (): void => {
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

const PlayerUseCase = ({ blocks }): JSX.Element => {

  const update = (): void => {
    blocks.players?.current?.getByIndex(0)?.getSeat()?.setType(SeatType.Reserved)
  }

  const hide = (): void => {
    blocks.players?.current?.getAll().forEach((player: BlockPlayerRef) => {
      player.setVisibility(false)
      player.getStatus()?.showBlackout(false)
    })
  }

  const show = useCallback((): void => {
    blocks.players?.current?.getAll().forEach((player: BlockPlayerRef) => player.setVisibility(true))
  }, [blocks.players])

  const userReset = (): void => {
    blocks.players?.current?.getAll().forEach((player: BlockPlayerRef) => {
      player.setVisibility(false)
      player.handStrength([])
    })
  }

  const flip = (): void => {
    blocks.players?.current?.getAll().forEach((player: BlockPlayerRef) => player.flip())
  }

  const winType = (): void => {
    blocks.players?.current?.getAll().forEach((player: BlockPlayerRef) => player.handStrength(['THREE OF A KIND', 'TWO PAIR']))
  }

  useEffect(() => {

    const playerRandom = (): void => {
      blocks.players?.current?.getAll().forEach((player: BlockPlayerRef, index: number) => {
        player.setAvatar(index + 1, ACTIVE_AVATAR.INTERNAL)
        // player.getBountyChip().show('888.88')
        player.setUsername(`User-${index}`)
        player.setBalance(`${Math.round(Math.random() * 1000)}L`)
      })
    }

    if (blocks.players?.current) {
      playerRandom()
      show()
    }
  }, [blocks.players, show])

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

const WinnerUseCase = ({blocks}): JSX.Element => {

  const winners = Array(3).fill(0).map((_, k) => k)

  const show = (isWinTheButton: boolean): void => {
    try {
      winners.forEach((index) => blocks.winner?.current?.getByIndex(index).show(true, index, '+32,750', isWinTheButton))
    } catch (err) {
      console.log('winners show', err)
    }
  }
  const hide = (): void => {
    try {
      winners.forEach((index) => blocks.winner?.current?.getByIndex(index).hide(true))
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

const PERIMETER_POINTS_COUNT = 100
const TABLE_DESK_TYPE = 'classic'

export const TableAnimationStory = (props: INewTableAnimationStory): JSX.Element => {
  const blocksNotInitialized = useSharedValue(true, true)

  const { numberOfCards = 6, numberOfSeats = 6 } = props.route?.params || { numberOfCards: 6, numberOfSeats: 6 }

  const { USERS, SEAT_IDS } = useMemo(() => {

    const seatIds = Array(numberOfSeats).fill(0).map((_, i) => i)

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

    const users = seatIds
      .map((seatId) => Object.assign({}, USER_INFO, { stake: seatId, seatId }))
      .filter((user) => !DISABLED_SEAT.includes(user.seatId))

    return {
      USERS: users,
      SEAT_IDS: seatIds
    }
  }, [numberOfSeats])

  const points = useGamePoints('demo-table', numberOfSeats, numberOfCards, PERIMETER_POINTS_COUNT)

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

  const onCardPress = async (seatId: number, showCardDetails: ObjectType): Promise<boolean> => {
    console.log('onCardPress', seatId, showCardDetails)
    await delay(100)
    return true
  }

  const TableBlocks = (): JSX.Element => (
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

  return (
    <View style={styles.Container}>
      <TableBlocks />
      <View style={styles.Buttons}>
        <ScrollView>
          <CardsHandStrengthUseCase points={points} blocks={blocks} />
          <BankUseCase blocks={blocks} />
          <DealCardsUseCase blocks={blocks} USERS={USERS} numberOfCards={numberOfCards} />
          <OpenCardsUseCase blocks={blocks} />
          <EmojiUseCase points={points} blocks={blocks} />
          <ThrowObjectUseCase points={points} blocks={blocks} />
          <PlayerUseCase blocks={blocks} />
          <StatusesUseCase blocks={blocks} />
          <ChipsUseCase blocks={blocks} />
          <WinnerUseCase blocks={blocks} />
          <ChatsBubbleUseCase points={points} blocks={blocks} />
          <RitUseCase blocks={blocks} />
          <TimingUseCase blocks={blocks} USERS={USERS} />
          <DealerUseCase blocks={blocks} />
          <ResetUseCase blocks={blocks} SEAT_IDS={SEAT_IDS} />
          <SeatsSpinUseCase points={points} numberOfSeats={numberOfSeats} />
        </ScrollView>
      </View>
    </View>
  )
}
