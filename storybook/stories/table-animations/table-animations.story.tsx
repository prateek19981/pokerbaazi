import React, { useEffect, useRef, useState } from 'react'
import { Animated, ScrollView, View } from 'react-native'

import { CustomImage, CustomImageBackground, CustomButton } from '@components'

import {
  BlockChatBubble,
  BlockDealCards,
  BlockDealer,
  BlockMoveChips,
  BlockOpenCards,
  BlockTiming,
  BlockWinner,
  BlockBountyChips,
  BlockHandStrengthMeter,
  handStrengthDetails,
  BlockThrowObjects,
  BlockPlayer
} from '../../../app/screens/poker-tables/poker-table-view/blocks'
import { useGamePoints } from '../../../app/screens/poker-tables/poker-table-view/import/use-game-points'
import { UseCase } from '../../views'
import { assets } from '../../../app/screens/poker-tables/poker-table-view/poker-table-view.assets'
import { DURATION_BLOCKS } from '../../../app/screens/poker-tables/poker-table-view/poker-table-view.config'

import { styles } from './table-animations.styles'

const cards = [
  'AS',
  '2S',
  '3S',
  '4S',
  '5S',
  '6S',
  '7S',
  '8S',
  '9S',
  '10S',
  'JS',
  'QS',
  'KS',
  'AH',
  '2H',
  '3H',
  '4H',
  '5H',
  '6H',
  '7H',
  '8H',
  '9H',
  '10H',
  'JH',
  'QH',
  'KH',
  'AC',
  '2C',
  '3C',
  '4C',
  '5C',
  '6C',
  '7C',
  '8C',
  '9C',
  '10C',
  'JC',
  'QC',
  'KC',
  'AD',
  '2D',
  '3D',
  '4D',
  '5D',
  '6D',
  '7D',
  '8D',
  '9D',
  '10D',
  'JD',
  'QD',
  'KD',
]

const userInfo = {
  avatarId: 1,
  cards: ['CB', 'CB'],
  level: 'SOLDIER',
  seatId: 1,
  stake: 28.46,
  state: 'waitingForBlinds',
  userId: 1631253,
  username: 'user871',
}

const random = (min, max) => Math.floor(min + Math.random() * (max + 1 - min))
const randomUnique = (prev, min, max) => {
  const number = random(min, max)
  if (prev.includes(number)) {
    return randomUnique(prev, min, max)
  }
  return number
}
const numberOfSeats = 6
const numberOfCards = 6
const seatIds = Array(numberOfSeats)
  .fill(0)
  .reduce((prev) => {
    const number = randomUnique(prev, 0, numberOfSeats - 1)
    prev.push(number)
    return prev
  }, [])

const users = seatIds.map((seatId) => Object.assign({}, { ...userInfo, stake: seatId }, { seatId }))

// const statuses = ['call', 'check', 'fold', 'raise', 'allin', 'extraTime', 'disconnected', 'disconnectedTime', 'waitingForBlinds', 'sitOut', 'Reserved', 'none']

export const TableAnimationsStory = () => {

  const chipRef = useRef(null)
  const spinnerRef = useRef(null)
  const playerRef = useRef(null)
  const playerBadgeRef = useRef(null)
  const cardsBetRef = useRef(null)
  const dealerRef = useRef(null)
  const dealCardsRef = useRef(null)
  const chatBubbleRef = useRef(null)
  const bountyChipsRef = useRef(null)
  const handStrengthMeter = useRef(null)
  const blockThrowObjectsRef = useRef(null)

  const isPLO6 = numberOfCards === 6
  const blocksCommonValues = useRef({
    values: {
      isTourney: false,
      isPLO6,
      currentUserSeated: false,
      isAnonymousTable: false,
      seatsTaken: [],
      isZoomGame: false
    },
    animatedValues: {
      isTourney: new Animated.Value(0),
      isPLO6: new Animated.Value(isPLO6 ? 1 : 0),
      currentUserSeated: new Animated.Value(0),
      isAnonymousTable: new Animated.Value(0),
      seatsTaken: Array(8).fill(0).map(_ => new Animated.Value(0)),
      opacity: new Animated.Value(0)
    },
  }).current

  const [ready, setReady] = useState(false)
  const points = useGamePoints()

  const winnerRefs = useRef(null)

  const winnerShow = (time, isWinTheButton = false) => {
    winnerRefs.current.show(time, [
      { seatId: 1, winnerProfit: 100, isWinTheButton },
      { seatId: 2, winnerProfit: 200, isWinTheButton },
      { seatId: 4, winnerProfit: 400, isWinTheButton },
    ])
  }
  const winnerHide = (time) => {
    winnerRefs.current.hide(time)
  }

  const winnerReset = () => {
    winnerRefs.current.reset()
  }

  const spinnerAbort = () => {
    spinnerRef.current?.hide()
  }
  const spinner = (time, userPositionId = Math.round(Math.random() * 7)) => {
    // spinnerAbort()
    const seconds = 12
    spinnerRef.current?.show(time, userPositionId, seconds)
  }

  const dealerShow = (time, dealPositionId) => {
    dealerRef.current?.show(time, dealPositionId)
  }

  const dealerHide = (time) => {
    dealerRef.current?.hide(time)
  }

  const userHide = (time) => {
    playerRef.current?.hide(time, seatIds[0])
  }
  const userHideMultiple = (time) => {
    playerRef.current?.hideMultiple(time, seatIds.slice(1))
  }
  const userShow = (time) => {
    playerRef.current?.show(time, users[0])
  }

  const userShowMultiple = (time) => {
    playerRef.current?.showMultiple(time, users.slice(1), [])
  }

  const userInit = (time) => {
    playerRef.current?.init(time, users)
  }

  const userReset = (time) => {
    users.forEach((_, i) => {
      playerRef.current?.hide(time, seatIds[i])
    })
  }

  const onToggleStatus = (time, status) => {
    const seatId = seatIds[0]
    playerRef.current && playerRef.current.status(time, seatId, status)
  }

  const cleanStatus = (time) => {
    playerRef.current && playerRef.current.clean(time)
  }

  const chipsBet = (time, multiplier = 1) => {
    chipRef.current &&
      chipRef.current.betChips(time, [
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

  const chipsWin = (time) => {
    chipRef.current.winChips(
      time,
      seatIds.map((seatId) => ({
        seatId,
        amount: 100,
      })),
    )
  }

  const onPlayerPress = (user) => {
    console.log(JSON.stringify(user))
  }

  const bountyChips = () => {
    bountyChipsRef.current &&
      bountyChipsRef.current.show([
        { showBounty: true, bountyAmount: '88.88K', seatId: 0 },
        { showBounty: true, bountyAmount: '88.88K', seatId: 1 },
        { showBounty: true, bountyAmount: 3000, seatId: 2 },
        { showBounty: true, bountyAmount: 4000, seatId: 3 },
        { showBounty: true, bountyAmount: 5000, seatId: 4 },
        { showBounty: true, bountyAmount: 6000, seatId: 5 },
        { showBounty: true, bountyAmount: 5000, seatId: 6 },
        { showBounty: true, bountyAmount: 6000, seatId: 7 },
      ])
  }

  useEffect(() => {
    if (!ready) {
      points.initialize(numberOfSeats, numberOfCards, 500, false)
      points.shiftSeats(0, 0)
      points.shiftPoint(0, points.timing[0])
      points.shiftPoint(1, points.winner[0])
      points.shiftPoint(6, points.winner[1])
      points.shiftPoint(1, points.winner[2])
      points.shiftPoint(0, points.dealer[0])
      points.shiftPoint(0, points.dealer[1])

      setReady(true)

      setTimeout(() => {
        userInit(0)
        chipsBet(0)
        bountyChips()

        // dealCardsRef.current.dealCards(0, seatIds, points.numberOfCards, [{
        //   seatId: seatIds[2],
        //   userCards: ['3S', '4S']
        // }])
        // cardsBetRef.current.open(1250, cardsArr.slice(0, 5))
      }, 0)
    }
  }, [points, ready])

  const TableBlocks = () => {
    return (
      <CustomImageBackground source={assets.Background['classic']} style={styles.Content}>
        <CustomImage style={styles.TableBackground} source={assets.Desk['classic']} fadeDuration={0} resizeMode={'contain'} />
        <BlockDealCards points={points} ref={dealCardsRef} duration={DURATION_BLOCKS} />
        <BlockMoveChips ref={chipRef} points={points} duration={DURATION_BLOCKS} />
        <BlockOpenCards ref={cardsBetRef} duration={DURATION_BLOCKS} blocksCommonValues={blocksCommonValues} />
        <BlockWinner ref={winnerRefs} points={points} duration={DURATION_BLOCKS} />
        <BlockPlayer ref={playerRef} points={points} onPress={onPlayerPress} duration={DURATION_BLOCKS} isZoom={false} blocksCommonValues={blocksCommonValues}/>
        <BlockTiming ref={spinnerRef} points={points} duration={DURATION_BLOCKS} />
        <BlockDealer ref={dealerRef} points={points} duration={DURATION_BLOCKS} blocksCommonValues={blocksCommonValues}/>
        <BlockChatBubble ref={chatBubbleRef} points={points} blocksCommonValues={blocksCommonValues}/>
        <BlockBountyChips ref={bountyChipsRef} duration={DURATION_BLOCKS} points={points} />
        <BlockHandStrengthMeter ref={handStrengthMeter} duration={DURATION_BLOCKS} points={points} blocksCommonValues={blocksCommonValues}/>
        <BlockThrowObjects ref={blockThrowObjectsRef} duration={DURATION_BLOCKS} points={points} blocksCommonValues={blocksCommonValues}/>
        {/* {points && points.renderTestPoints()} */}
        {/* {points && points.renderPerimeterPoints()} */}
      </CustomImageBackground>
    )
  }

  const DealCardsUseCase = () => {
    return (
      <UseCase text='Should play deal cards animation'>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Deal Cards'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => dealCardsRef.current.dealCards(0, users)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />

          <CustomButton
            type={'solid'}
            title={'50%'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => dealCardsRef.current.dealCards((numberOfSeats * numberOfCards * 75) / 2, users)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'null'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => dealCardsRef.current.dealCards(null, users)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Open Cards'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => {
              dealCardsRef.current.openCards(
                0,
                users.map((user, i) => ({
                  ...user,
                  cards: cards.slice(i * numberOfCards, (i + 1) * numberOfCards),
                })),
                0)
            }}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'50%'}
            titleStyle={styles.TableButtonTitle}
            onPress={() =>
              dealCardsRef.current.openCards(
                150,
                users.map((user, i) => ({
                  ...user,
                  cards: cards.slice(i * numberOfCards, (i + 1) * numberOfCards),
                })),
                0,
              )
            }
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'null'}
            titleStyle={styles.TableButtonTitle}
            onPress={() =>
              dealCardsRef.current.openCards(
                null,
                users.map((user, i) => ({
                  ...user,
                  cards: cards.slice(i * numberOfCards, (i + 1) * numberOfCards),
                })),
                0,
              )
            }
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title='Highlight'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() =>
            dealCardsRef.current.highlightCards(0, [
              {
                seatId: 3,
                userCards: ['3S', '4S'],
                userWinCards: ['3S', '4S'],
              },
              {
                seatId: 1,
                userCards: ['3S', '4S'],
                userWinCards: ['3S', '4S'],
              },
            ])
          }
          containerStyle={styles.ButtonContainer}
        />
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'remove'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => dealCardsRef.current.removeCards(0, 3)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'50%'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => dealCardsRef.current.removeCards(125, 3)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'null'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => dealCardsRef.current.removeCards(null, 3)}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title={'Reset'}
          titleStyle={styles.TableButtonTitle}
          onPress={() => dealCardsRef.current.resetCards(0)}
          style={styles.Button}
          containerStyle={styles.ButtonContainer}
        />
        <CustomButton
          type={'solid'}
          title={'Dim'}
          titleStyle={styles.TableButtonTitle}
          onPress={() => dealCardsRef.current.dimCards(0, 0)}
          style={styles.Button}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const WinningPercentageUseCase = () => {
    return (
      <UseCase text='Should display winning percentage'>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Show'}
            titleStyle={styles.TableButtonTitle}
            onPress={() => {
              dealCardsRef.current.showPercentage(
                { 0: '0', 1: '60', 2: '50', 3: '60', 4: '50', 5: '60', 6: '50', 7: '60' },
                0,
              )
            }}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'50%'}
            titleStyle={styles.TableButtonTitle}
            onPress={() =>
              dealCardsRef.current.showPercentage(
                { 0: '50', 1: '60', 2: '50', 3: '60', 4: '50', 5: '60', 6: '50', 7: '60' },
                37,
              )
            }
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'null'}
            titleStyle={styles.TableButtonTitle}
            onPress={() =>
              dealCardsRef.current.showPercentage(
                { 0: '0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7' },
                null,
              )
            }
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title={'Reset'}
          titleStyle={styles.TableButtonTitle}
          onPress={() => dealCardsRef.current.resetPercentage()}
          style={styles.Button}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const HandStrengthUseCase = () => {
    return (
      <UseCase text={'Hand strength meter'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Show'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => handStrengthMeter.current.show('Full house')}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='Hide'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => handStrengthMeter.current.hide()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Reset'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => handStrengthMeter.current.reset()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          {handStrengthDetails.map((handStrength, index) => {
            return (
              <CustomButton
                type={'solid'}
                key={`hand-strength-${index + 1}`}
                title={`${index + 1}`}
                titleStyle={styles.TableButtonTitle}
                style={styles.Button}
                onPress={() => handStrengthMeter.current.update(handStrength.rank)}
                containerStyle={styles.ButtonContainer}
              />
            )
          })}
        </View>
      </UseCase>
    )
  }

  const TableCardsUseCase = () => {
    return (
      <UseCase text={'Should play card animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Flop'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(0, cards.slice(0, 3))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(375, cards.slice(0, 3))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(null, cards.slice(0, 3))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Turn'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(0, cards.slice(0, 4))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(375, cards.slice(0, 4))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(null, cards.slice(0, 4))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='River'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(0, cards.slice(0, 5))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(500, cards.slice(0, 5))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(null, cards.slice(0, 5))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Flop 2'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(0, cards.slice(0, 8))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(375, cards.slice(0, 8))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(null, cards.slice(0, 8))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Turn 2'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(0, cards.slice(0, 9))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(375, cards.slice(0, 9))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(null, cards.slice(0, 9))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='River 2'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(0, cards.slice(0, 10))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(375, cards.slice(0, 10))}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => cardsBetRef.current.open(null, cards.slice(0, 10))}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title='Highlight'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => cardsBetRef.current.highlight(0, cards.slice(0, 10))}
          containerStyle={styles.ButtonContainer}
        />
        <CustomButton
          type={'solid'}
          title='Reset'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => cardsBetRef.current.reset()}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const PlayerUseCase = () => {
    return (
      <UseCase text={'Should play player animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Init'
            onPress={() => userInit(0)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => userInit(100)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => userInit(null)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='show'
            onPress={() => userShow(0)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => userShow(100)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => userShow(null)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='show multiple'
            onPress={() => userShowMultiple(0)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => userShowMultiple(100)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => userShowMultiple(null)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='hide'
            onPress={() => userHide(0)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => userHide(100)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => userHide(null)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='hide multiple'
            onPress={() => userHideMultiple(0)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => userHideMultiple(100)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => userHideMultiple(null)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='sit out'
            onPress={() => onToggleStatus(0, 'sitOut')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => onToggleStatus(50, 'sitOut')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => onToggleStatus(null, 'sitOut')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='fold'
            onPress={() => onToggleStatus(0, 'fold')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => onToggleStatus(50, 'fold')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => onToggleStatus(null, 'fold')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='muck'
            onPress={() => onToggleStatus(0, 'muck')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => onToggleStatus(50, 'muck')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => onToggleStatus(null, 'muck')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='SB'
            onPress={() => onToggleStatus(0, 'SB')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => onToggleStatus(50, 'SB')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => onToggleStatus(null, 'SB')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='disconnected'
            onPress={() => onToggleStatus(0, 'disconnected')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => onToggleStatus(50, 'disconnected')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => onToggleStatus(null, 'disconnected')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='waiting for blinds'
            onPress={() => onToggleStatus(0, 'waitingForBlinds')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => onToggleStatus(50, 'waitingForBlinds')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => onToggleStatus(null, 'waitingForBlinds')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='none'
            onPress={() => onToggleStatus(0, 'none')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => onToggleStatus(50, 'none')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => onToggleStatus(null, 'none')}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='clean'
            onPress={() => cleanStatus(0)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => cleanStatus(75)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => cleanStatus(null)}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title='balance'
          onPress={() => playerBadgeRef.current.balance([{ seatId: seatIds[1], balance: 100 }])}
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          containerStyle={styles.ButtonContainer}
        />
        <CustomButton
          type={'solid'}
          title='Reset'
          onPress={() => userReset(0)}
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const SeatsSpinUseCase = () => {
    return (
      <UseCase text='Should spin seats'>
        <View style={styles.Column}>
          {Array(numberOfSeats - 1).fill(0).map((v, i) => (
            <CustomButton
              type={'solid'}
              key={`shift-${i}`}
              title={`${i + 1}`}
              titleStyle={styles.TableButtonTitle}
              style={styles.SpinButton}
              onPress={() => points.shiftSeats(i + 1, 500)}
              containerStyle={styles.ButtonContainer}
            />
          ))}
        </View>
        <CustomButton
          type={'solid'}
          title='Reset Seats Spin'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => points.shiftSeats(0, 500)}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const WinnerAnimationUseCase = () => {
    return (
      <UseCase text='Should play winner animation'>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Winner'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => winnerShow(0)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => winnerShow(1000)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => winnerShow(null)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title='Hide'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => winnerHide(0)}
          containerStyle={styles.ButtonContainer}
        />
        <CustomButton
          type={'solid'}
          title='Reset'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => winnerReset()}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const WinTheButtonAnimationUseCase = () => {
    return (
      <UseCase text='Should play win the button animation'>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Winner'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => winnerShow(0, true)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => winnerShow(1000, true)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => winnerShow(null, true)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title='Hide'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => winnerHide(0)}
          containerStyle={styles.ButtonContainer}
        />
        <CustomButton
          type={'solid'}
          title='Reset'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => winnerReset()}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const BetChipsUseCase = () => {
    return (
      <UseCase text={'Should play bet chips animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Chips Bet'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipsBet(0)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipsBet(75)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipsBet(null)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Update Bet'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipsBet(0, 2)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipsBet(75, 2)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipsBet(null, 2)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Chips Collect'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipRef.current.collectChips(0)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipRef.current.collectChips(325)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipRef.current.collectChips(null)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title='Update stacks'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() =>
            chipRef.current.updatePotsAmounts(0, {
              pots: Array(7).fill(0).map((_, i) => Math.round((i + 1) * 1000)),
              potsRit: Array(2).fill(0).map((_, i) => Math.round((i + 1) * 1000)),
            })
          }
          containerStyle={styles.ButtonContainer}
        />
        <CustomButton
          type={'solid'}
          title='bank'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => chipRef.current.bank()}
          containerStyle={styles.ButtonContainer}
        />
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Win'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipsWin(0)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipsWin(250)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => chipsWin(null)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title='Reset'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => chipRef.current.reset()}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const SpinnerUseCase = () => {
    return (
      <UseCase text={'Should play spinner animation'}>
        <View style={styles.Column}>
          {users.map((_, i) => (
            <CustomButton
              type={'solid'}
              key={`spin-${i}`}
              title={`${i}`}
              titleStyle={styles.TableButtonTitle}
              style={styles.SpinButton}
              onPress={() => spinner(0, i)}
              containerStyle={styles.ButtonContainer}
            />
          ))}
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Timing'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => spinner(0)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => spinner(6000)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            onPress={() => spinner(null)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title='Reset'
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          onPress={() => spinnerAbort()}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const DealerUseCase = () => {
    return (
      <UseCase text={'Should play dealer animation'}>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title='Dealer Show'
            onPress={() => dealerShow(0, Math.round(Math.random() * 7))}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='50%'
            onPress={() => dealerShow(100, Math.round(Math.random() * 7))}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title='null'
            onPress={() => dealerShow(null, Math.round(Math.random() * 7))}
            titleStyle={styles.TableButtonTitle}
            style={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <CustomButton
          type={'solid'}
          title='Dealer Hide'
          onPress={() => dealerHide(0)}
          titleStyle={styles.TableButtonTitle}
          style={styles.Button}
          containerStyle={styles.ButtonContainer}
        />
      </UseCase>
    )
  }

  const ChatBubbleUseCase = () => {
    return (
      <UseCase text='Should show chat bubble'>
        <View style={styles.Column}>
          {users.map((_, i) => (
            <CustomButton
              type={'solid'}
              key={`shift-${i}`}
              title={`${i}`}
              titleStyle={styles.TableButtonTitle}
              style={styles.SpinButton}
              onPress={() => chatBubbleRef.current.show(i, 'Hello')}
              containerStyle={styles.ButtonContainer}
            />
          ))}
        </View>
      </UseCase>
    )
  }

  const UpdateCommonValuesUseCase = () => {
    return (
      <UseCase text='Should update common values'>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Join seat'}
            titleStyle={styles.TableButtonTitle}
            style={styles.SpinButton}
            onPress={() => blocksCommonValues.animatedValues.currentUserSeated.setValue(1)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'Leave seat'}
            titleStyle={styles.TableButtonTitle}
            style={styles.SpinButton}
            onPress={() => blocksCommonValues.animatedValues.currentUserSeated.setValue(0)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Column}>
          <CustomButton
            type={'solid'}
            title={'Set Tourney'}
            titleStyle={styles.TableButtonTitle}
            style={styles.SpinButton}
            onPress={() => blocksCommonValues.animatedValues.isTourney.setValue(1)}
            containerStyle={styles.ButtonContainer}
          />
          <CustomButton
            type={'solid'}
            title={'Set Not Tourney'}
            titleStyle={styles.TableButtonTitle}
            style={styles.SpinButton}
            onPress={() => blocksCommonValues.animatedValues.isTourney.setValue(0)}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </UseCase>
    )
  }

  const ThrowEmojiUseCase = () => {
    return (
      <UseCase text='Should throw emoji from one player to another'>
        {users.map((_, row) => (
          <View style={styles.Column} key={`throw-${row}`}>
            {users.map((_, col) =>
              row === col ? null : (
                <CustomButton
                  type={'solid'}
                  key={`throw-${row}-${col}`}
                  title={`${row}-${col}`}
                  titleStyle={styles.TableButtonTitle}
                  style={styles.SpinButton}
                  onPress={() => blockThrowObjectsRef.current?.show(row, col, 1)}
                  containerStyle={styles.ButtonContainer}
                  disabled={row === col}
                />
              ),
            )}
          </View>
        ))}
      </UseCase>
    )
  }

  return (
    ready && (
      <View style={styles.Container}>
        <TableBlocks />
        <View style={styles.Buttons}>
          <ScrollView>
            {/* <DealerUseCase /> */}
            <DealCardsUseCase />
            <SeatsSpinUseCase />
            <BetChipsUseCase />
            <WinningPercentageUseCase />
            <HandStrengthUseCase />
            <TableCardsUseCase />
            <PlayerUseCase />
            <WinnerAnimationUseCase />
            <WinTheButtonAnimationUseCase />
            <SpinnerUseCase />
            <ChatBubbleUseCase />
            <UpdateCommonValuesUseCase />
            <ThrowEmojiUseCase />
            <DealerUseCase />
          </ScrollView>
        </View>
      </View>
    )
  )
}
