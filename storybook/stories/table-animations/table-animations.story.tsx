import React, { useEffect, useRef, useState } from 'react'
import { Animated, ScrollView, View } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Button } from 'react-native-elements'
import {
  BlockChatBubble,
  BlockDealCards,
  BlockDealer,
  BlockMoveChips,
  BlockOpenCards,
  BlockPlayerBadge,
  BlockPlayerImage,
  BlockTiming,
  BlockWinner,
  BlockBountyChips
} from '../../../app/screens/poker-table-view/blocks'
import { useGamePoints } from '../../../app/screens/poker-table-view/import/use-game-points'

import { styles } from './table-animations.styles'
import { UseCase } from '../../views'
import { assets } from '../../../app/screens/poker-table-view/poker-table-view.assets'
import { CustomImage } from '../../../app/components/custom-image/custom-image'
import { CustomImageBackground } from '@components'
import { DURATION_BLOCKS } from '../../../app/screens/poker-table-view/poker-table-view.config'
import { BlockPlayer } from '../../../app/screens/poker-table-view/blocks/block-player/block-player'

const cards = [
  'AS', '2S', '3S', '4S', '5S', '6S', '7S', '8S', '9S', '10S', 'JS', 'QS', 'KS',
  'AH', '2H', '3H', '4H', '5H', '6H', '7H', '8H', '9H', '10H', 'JH', 'QH', 'KH',
  'AC', '2C', '3C', '4C', '5C', '6C', '7C', '8C', '9C', '10C', 'JC', 'QC', 'KC',
  'AD', '2D', '3D', '4D', '5D', '6D', '7D', '8D', '9D', '10D', 'JD', 'QD', 'KD',
]

const userInfo = {
  "avatarId": 1,
  "cards": ["CB", "CB"],
  "level": "SOLDIER",
  "seatId": 1,
  "stake": 28.46,
  "state": "waitingForBlinds",
  "userId": 1631253,
  "username": "user871",
}

const random = (min, max) => Math.floor(min + Math.random() * (max + 1 - min))
const randomUnique = (prev, min, max) => {
  const number = random(min, max)
  if (prev.includes(number)) {
    return randomUnique(prev, min, max)
  }
  return number
}
const numberOfSeats = 8
const numberOfCards = 5
const seatIds = Array(numberOfSeats).fill(0).reduce((prev) => {
  const number = randomUnique(prev, 0, numberOfSeats - 1)
  prev.push(number)
  return prev
}, [])

const users = seatIds.map((seatId) => Object.assign({}, { ...userInfo, stake: seatId }, { seatId }))

const statuses = ['call', 'check', 'fold', 'raise', 'allin', 'extraTime', 'disconnected', 'disconnectedTime', 'waitingForBlinds', 'sitOut', 'Reserved', 'none']

storiesOf('Poker Story', module).add('Table Animations', () => {

  const chipRef = useRef(null)
  const spinnerRef = useRef(null)
  const playerRef = useRef(null)
  const playerImageRef = useRef(null)
  const playerBadgeRef = useRef(null)
  const cardsBetRef = useRef(null)
  const dealerRef = useRef(null)
  const dealCardsRef = useRef(null)
  const chatBubbleRef = useRef(null)
  const bountyChipsRef = useRef(null)

  const blocksCommonValues = useRef({
    values: {
      isTourney: false,
      currentUserSeated: false,
      seatsTaken: []
    },
    animatedValues: {
      isTourney: new Animated.Value(0),
      opacity: new Animated.Value(0),
      currentUserSeated: new Animated.Value(0),
      seatsTaken: new Array(8).fill(0).map(_ => new Animated.Value(0))
    }
  }).current

  const self = useRef({
    status: 'none',
    turn: 'none',
  }).current

  const [ready, setReady] = useState(false)
  const points = useGamePoints(ready)

  // useMemo(() => points.initialize(8, 500), [])

  // const cardsDealPosition = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const winnerRefs = useRef(null)

  const winnerShow = (time) => {
    winnerRefs.current.show(
      time,
      [
        { seatId: 1, profit: 1000 },
        { seatId: 2, profit: 200 },
        { seatId: 4, profit: 400 },
      ]
    )
  }
  const winnerHide = (time) => {
    winnerRefs.current.hide(time)
  }

  const winnerReset = () => {
    winnerRefs.current.reset()
  }

  const spinnerAbort = () => {
    spinnerRef.current && spinnerRef.current.hide()
  }
  const spinner = (time, userPositionId = Math.round(Math.random() * 7)) => {
    // spinnerAbort()
    const seconds = 12
    spinnerRef.current && spinnerRef.current.show(time, userPositionId, seconds)
  }

  const dealerShow = (time, dealPositionId) => {
    dealerRef.current && dealerRef.current.show(time, dealPositionId)
  }

  const dealerHide = (time) => {
    dealerRef.current && dealerRef.current.hide(time)
  }

  const userHide = (time) => {
    playerRef.current && playerRef.current.hide(time, seatIds[0])
    // playerBadgeRef.current && playerBadgeRef.current.hide(time, seatIds[0])
    // playerImageRef.current && playerImageRef.current.hide(time, seatIds[0])
  }
  const userShow = (time) => {
    playerRef.current && playerRef.current.show(time, users[0])
    // playerImageRef.current && playerImageRef.current.show(time, users[0])
    // playerBadgeRef.current && playerBadgeRef.current.show(time, users[0])
  }

  const userInit = (time) => {
    playerRef.current && playerRef.current.init(time, users)
    // playerImageRef.current && playerImageRef.current.init(time, users)
    // playerBadgeRef.current && playerBadgeRef.current.init(time, users)
  }

  const userReset = (time) => {
    users.forEach((_, i) => {
      playerRef.current && playerRef.current.hide(time, seatIds[i])
      // playerBadgeRef.current && playerBadgeRef.current.hide(time, seatIds[i])
      // playerImageRef.current && playerImageRef.current.hide(time, seatIds[i])
    })
  }

  const onChangeStatus = (time) => {
    const seatId = seatIds[0]

    const index = statuses.findIndex(el => el === self.status)

    if (index !== -1) {
      const nextIndex = index + 1 >= statuses.length ? 0 : index + 1
      const status = statuses[nextIndex]
      playerRef.current && playerRef.current.status(time, seatId, status)
      // playerImageRef.current && playerImageRef.current.status(time, seatId, status)
      // playerBadgeRef.current && playerBadgeRef.current.status(time, seatId, status)
      self.status = status
    }
  }

  const onToggleStatus = (time, status) => {
    const seatId = seatIds[0]
    playerRef.current && playerRef.current.status(time, seatId, status)
  }

  const cleanStatus = (time) => {
    playerRef.current && playerRef.current.clean(time)
    // playerImageRef.current && playerImageRef.current.clean(time)
    // playerBadgeRef.current && playerBadgeRef.current.clean(time)
  }

  const chipsBet = (time) => {
    chipRef.current && chipRef.current.betChips(time, [{
      seatId: 0,
      amount: 100,
    }, {
      seatId: 1,
      amount: 1000,
    }, {
      seatId: 2,
      amount: 1000,
    }, {
      seatId: 3,
      amount: 1000,
    }, {
      seatId: 4,
      amount: 100,
    }, {
      seatId: 5,
      amount: 1000,
    }, {
      seatId: 6,
      amount: 1000,
    }, {
      seatId: 7,
      amount: 1000,
    }])
  }

  const chipsWin = (time, isRit) => {
    chipRef.current.winChips(time, [{
      seatId: isRit ? 1 : 2,
      winAmount: 300,
    }, {
      seatId: isRit ? 3 : 4,
      winAmount: 1700,
    }, {
      seatId: isRit ? 5 : 6,
      winAmount: 1700,
    }], isRit)
  }

  const bountyChips = () => {
    bountyChipsRef.current && bountyChipsRef.current.show([
      { showBountyDetails: true, bountyAmount: 1000 },
      { showBountyDetails: true, bountyAmount: 2000 },
      { showBountyDetails: true, bountyAmount: 3000 },
      { showBountyDetails: true, bountyAmount: 4000 },
      { showBountyDetails: true, bountyAmount: 5000 },
      { showBountyDetails: true, bountyAmount: 6000 },
    ])
  }

  useEffect(() => {
    if (!ready) {

      points.initialize(numberOfSeats, numberOfCards, 500)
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

  return ready && (
    <View style={styles.Container}>
      <CustomImageBackground source={assets.Background['classic']} style={styles.Content}>
        <CustomImage style={styles.TableBackground} source={assets.Desk['classic']} fadeDuration={0} resizeMode={'contain'} />
        <BlockDealCards
          points={points}
          ref={dealCardsRef}
          duration={DURATION_BLOCKS}
        />
        <BlockMoveChips
          ref={chipRef}
          points={points}
          duration={DURATION_BLOCKS}
        />
        <BlockOpenCards
          ref={cardsBetRef}
          duration={DURATION_BLOCKS}
        />
        <BlockWinner
          ref={winnerRefs}
          points={points}
          duration={DURATION_BLOCKS}
        />
        <BlockPlayer
          ref={playerRef}
          points={points}
          onPress={(user) => console.log(user)}
          duration={DURATION_BLOCKS}
          blocksCommonValues={blocksCommonValues}
        />
        {/* <BlockPlayerImage */}
        {/*  ref={playerImageRef} */}
        {/*  points={points} */}
        {/*  onPress={(user) => console.log(user)} */}
        {/*  duration={DURATION_BLOCKS} */}
        {/*  blocksCommonValues={blocksCommonValues} */}
        {/* /> */}
        {/* <BlockPlayerBadge */}
        {/*  ref={playerBadgeRef} */}
        {/*  points={points} */}
        {/*  onPress={(user) => console.log(user)} */}
        {/*  duration={DURATION_BLOCKS} */}
        {/* /> */}
        <BlockTiming
          ref={spinnerRef}
          points={points}
          duration={DURATION_BLOCKS}
        />
        <BlockDealer
          ref={dealerRef}
          points={points}
          duration={DURATION_BLOCKS}
        />
        <BlockChatBubble
          ref={chatBubbleRef}
          points={points}
        />
        <BlockBountyChips ref={bountyChipsRef} duration={DURATION_BLOCKS} points={points}/>
        {/* {points && points.renderTestPoints()} */}
      </CustomImageBackground>
      <View style={styles.Buttons}>
        <ScrollView>

          <UseCase text={'Should play player animation'}>
            <View style={styles.Column}>
              <Button
                title="Init"
                onPress={() => userInit(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => userInit(100)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />

              <Button
                title="null"
                onPress={() => userInit(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="show"
                onPress={() => userShow(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => userShow(100)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => userShow(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Hide"
                onPress={() => userHide(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => userHide(100)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => userHide(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Toggle Status sitOut"
                onPress={() => onToggleStatus(0, 'sitOut')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => onToggleStatus(50, 'sitOut')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => onToggleStatus(null, 'sitOut')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View><View style={styles.Column}>
              <Button
                title="Toggle Status fold"
                onPress={() => onToggleStatus(0, 'fold')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => onToggleStatus(50, 'fold')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => onToggleStatus(null, 'fold')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Toggle Status disconnected"
                onPress={() => onToggleStatus(0, 'disconnected')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => onToggleStatus(50, 'disconnected')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => onToggleStatus(null, 'disconnected')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View><View style={styles.Column}>
              <Button
                title="Toggle Status waitingForBlinds"
                onPress={() => onToggleStatus(0, 'waitingForBlinds')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => onToggleStatus(50, 'waitingForBlinds')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => onToggleStatus(null, 'waitingForBlinds')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View><View style={styles.Column}>
              <Button
                title="Toggle Status none"
                onPress={() => onToggleStatus(0, 'none')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => onToggleStatus(50, 'none')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => onToggleStatus(null, 'none')}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="clean"
                onPress={() => cleanStatus(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => cleanStatus(75)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => cleanStatus(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title="balance"
              onPress={() => playerBadgeRef.current.balance([
                { seatId: seatIds[1], balance: 100 }
              ])}
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
            <Button
              title="Reset"
              onPress={() => userReset(0)}
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
          </UseCase>

          <UseCase text={'Should play player animation'}>
            <View style={styles.Column}>
              <Button
                title="Init"
                onPress={() => userInit(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => userInit(100)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />

              <Button
                title="null"
                onPress={() => userInit(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="show"
                onPress={() => userShow(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => userShow(100)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => userShow(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Hide"
                onPress={() => userHide(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => userHide(100)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => userHide(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Toggle Status"
                onPress={() => onChangeStatus(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => onChangeStatus(50)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => onChangeStatus(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="clean"
                onPress={() => cleanStatus(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => cleanStatus(75)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => cleanStatus(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title="balance"
              onPress={() => playerBadgeRef.current.balance([
                { seatId: seatIds[1], balance: 100 }
              ])}
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
            <Button
              title="Reset"
              onPress={() => userReset(0)}
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
          </UseCase>

          <UseCase text="Should spin seats">
            <View style={styles.Column}>
              {
                new Array(numberOfSeats - 1).fill(0).map((v, i) =>
                  <Button
                    key={`shift-${i}`}
                    title={`${i + 1}`}
                    titleStyle={styles.TableButtonTitle}
                    buttonStyle={styles.SpinButton}
                    onPress={() => points.shiftSeats(i + 1, 500)}
                    containerStyle={styles.ButtonContainer}
                  />
                )
              }
            </View>
            {/* <View style={styles.Column}> */}
            {/*  { */}
            {/*    new Array(6).fill(0).map((v, i) => */}
            {/*      <Button */}
            {/*        key={`shift-${i}`} */}
            {/*        // title={`${i + 1}`} */}
            {/*        title={`${i + 1}`} */}
            {/*        titleStyle={styles.TableButtonTitle} */}
            {/*        buttonStyle={styles.SpinButton} */}
            {/*        // onPress={() => dealerShow(0, i)} */}
            {/*        // onPress={() => points.shiftSeats(i + 1, 0, 10000)} */}
            {/*        containerStyle={styles.ButtonContainer} */}
            {/*        onPress={() => chipRef.current.updatePotsAmounts(0, */}
            {/*          Array(i + 1).fill(0).map(() => Math.round(Math.random() * 1000)) */}
            {/*        )} */}
            {/*      /> */}
            {/*    ) */}
            {/*  } */}
            {/* </View> */}
            <Button
              title="Reset Seats Spin"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => points.shiftSeats(0, 500)}
              containerStyle={styles.ButtonContainer}
            />
          </UseCase>
          <UseCase text="Should play winner animation">
            <View style={styles.Column}>
              <Button
                title="Winner"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => winnerShow(0)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => winnerShow(1000)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => winnerShow(null)}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title="Hide"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => winnerHide(0)}
              containerStyle={styles.ButtonContainer}
            />
            <Button
              title="Reset"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => winnerReset()}
              containerStyle={styles.ButtonContainer}
            />
          </UseCase>
          <UseCase text="Should play deal cards animation">
            <View style={styles.Column}>
              <Button
                title={'Deal Cards'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.dealCards(0, users)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />

              <Button
                title={'50%'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.dealCards(numberOfSeats * numberOfCards * 75 / 2, users)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'null'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.dealCards(null, users)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title={'Open'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.openCards(0, users.map((user, i) => ({
                  ...user,
                  cards: cards.slice(i * numberOfCards, (i + 1) * numberOfCards)
                })))}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'50%'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.openCards(150, users.map((user, i) => ({
                  ...user,
                  cards: cards.slice(i * numberOfCards, (i + 1) * numberOfCards)
                })), 0)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'null'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.openCards(null, users.map((user, i) => ({
                  ...user,
                  cards: cards.slice(i * numberOfCards, (i + 1) * numberOfCards)
                })), 0)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title="Highlight"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => dealCardsRef.current.highlightCards(0, [{
                seatId: 3,
                userCards: ['3S', '4S'],
                userWinCards: ['3S', '4S'],
              },
              {
                seatId: 1,
                userCards: ['3S', '4S'],
                userWinCards: ['3S', '4S'],
              }])}
              containerStyle={styles.ButtonContainer}
            />
            <View style={styles.Column}>
              <Button
                title={'remove'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.removeCards(0, 3)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'50%'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.removeCards(125, 3)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'null'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.removeCards(null, 3)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title={'Reset'}
              titleStyle={styles.TableButtonTitle}
              onPress={() => dealCardsRef.current.resetCards(0)}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
            <Button
              title={'Dim'}
              titleStyle={styles.TableButtonTitle}
              onPress={() => dealCardsRef.current.dimCards(0, 0)}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
          </UseCase>
          <UseCase text="Should display winning percentage">
            <View style={styles.Column}>
              <Button
                title={'Show'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => { dealCardsRef.current.showPercentage({ 0: '0', 1: '60', 2: '50', 3: '60', 4: '50', 5: '60', 6: '50', 7: '60', }, 0) }}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />

              <Button
                title={'50%'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.showPercentage({ 0: '50', 1: '60', 2: '50', 3: '60', 4: '50', 5: '60', 6: '50', 7: '60' }, 37) }
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'null'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.current.showPercentage({ 0: '0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5', 6: '6', 7: '7' }, null)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title={'Reset'}
              titleStyle={styles.TableButtonTitle}
              onPress={() => dealCardsRef.current.resetPercentage()}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
          </UseCase>
          <UseCase text={'Should play chips bet animation'}>
            <View style={styles.Column}>
              <Button
                title="Chips Bet"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsBet(0)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsBet(75)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsBet(null)}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Chips Collect"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.collectChips(0)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.collectChips(325)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.collectChips(null)}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title="Update stacks"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => chipRef.current.updatePotsAmounts(0,
                {
                  pots: new Array(7).fill(0).map((_, i) => Math.round((i + 1) * 1000)),
                  potsRit: new Array(2).fill(0).map((_, i) => Math.round((i + 1) * 1000))
                }
              )}
              containerStyle={styles.ButtonContainer}
            />
            {/* <View style={{ flexDirection: 'row' }}> */}
            {/*  { */}
            {/*    new Array(7).fill(0).map((_, i) => */}
            {/*      <Button */}
            {/*        key={`${i + 1}`} */}
            {/*        title={`${i + 1}`} */}
            {/*        titleStyle={styles.TableButtonTitle} */}
            {/*        buttonStyle={styles.Button} */}
            {/*        onPress={() => chipRef.current.updatePotsAmounts(0, */}
            {/*          { */}
            {/*            pots: new Array(i + 1).fill(0).map((_, i) => Math.round((i + 1) * 1000)), */}
            {/*            potsRit: new Array(i + 1).fill(0).map((_, i) => Math.round((i + 1) * 1000)) */}
            {/*          } */}
            {/*        )} */}
            {/*        containerStyle={styles.ButtonContainer} */}
            {/*      />) */}
            {/*  } */}
            {/* </View> */}
            <Button
              title="bank"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => chipRef.current.bank()}
              containerStyle={styles.ButtonContainer}
            />
            <View style={styles.Column}>
              <Button
                title="Win"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsWin(0, false)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsWin(250, false)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsWin(null, false)}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Win Rit"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsWin(0, true)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsWin(250, true)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsWin(null, true)}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title="Reset"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => chipRef.current.reset()}
              containerStyle={styles.ButtonContainer}
            />
          </UseCase>
          <UseCase text={'Should play card animation'}>
            <View style={styles.Column}>
              <Button
                title="Flop"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(0, cards.slice(0, 3))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(625, cards.slice(0, 3))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(null, cards.slice(0, 3))}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Turn"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(0, cards.slice(0, 4))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(1250, cards.slice(0, 4))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(null, cards.slice(0, 4))}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="River"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(0, cards.slice(0, 5))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(1875, cards.slice(0, 5))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(null, cards.slice(0, 5))}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Flop 2"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(0, cards.slice(0, 8))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(1875, cards.slice(0, 8))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(null, cards.slice(0, 8))}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="Turn 2"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(0, cards.slice(0, 9))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(1875, cards.slice(0, 9))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(null, cards.slice(0, 9))}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title="River 2"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(0, cards.slice(0, 10))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(1875, cards.slice(0, 10))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(null, cards.slice(0, 10))}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title="Highlight"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => cardsBetRef.current.highlight(0, cards.slice(0, 10))}
              containerStyle={styles.ButtonContainer}
            />
            <Button
              title="Reset"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => cardsBetRef.current.reset()}
              containerStyle={styles.ButtonContainer}
            />
          </UseCase>
          <UseCase text={'Should play spinner animation'}>
            <View style={styles.Column}>
              {
                new Array(numberOfSeats).fill(0).map((v, i) =>
                  <Button
                    key={`spin-${i}`}
                    title={`${i}`}
                    titleStyle={styles.TableButtonTitle}
                    buttonStyle={styles.SpinButton}
                    onPress={() => spinner(0, i)}
                    containerStyle={styles.ButtonContainer}
                  />
                )
              }
            </View>
            <View style={styles.Column}>
              <Button
                title="Timing"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => spinner(0)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => spinner(6000)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => spinner(null)}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title="Reset"
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              onPress={() => spinnerAbort()}
              containerStyle={styles.ButtonContainer}
            />

          </UseCase>

          <UseCase text={'Should play dealer animation'}>
            <View style={styles.Column}>
              <Button
                title="Dealer Show"
                onPress={() => dealerShow(0, Math.round(Math.random() * 7))}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="50%"
                onPress={() => dealerShow(100, Math.round(Math.random() * 7))}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="null"
                onPress={() => dealerShow(null, Math.round(Math.random() * 7))}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <Button
              title="Dealer Hide"
              onPress={() => dealerHide(0)}
              titleStyle={styles.TableButtonTitle}
              buttonStyle={styles.Button}
              containerStyle={styles.ButtonContainer}
            />
          </UseCase>
          <UseCase text="Should show chat bubble">
            <View style={styles.Column}>
              {
                new Array(numberOfSeats).fill(0).map((v, i) =>
                  <Button
                    key={`shift-${i}`}
                    title={`${i}`}
                    titleStyle={styles.TableButtonTitle}
                    buttonStyle={styles.SpinButton}
                    onPress={() => chatBubbleRef.current.show(i, 'Hello')}
                    containerStyle={styles.ButtonContainer}
                  />
                )
              }
            </View>
          </UseCase>
          <UseCase text="Should update common values">
            <View style={styles.Column}>
              <Button
                title={'Join seat'}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.SpinButton}
                onPress={() => blocksCommonValues.animatedValues.currentUserSeated.setValue(1)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'Leave seat'}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.SpinButton}
                onPress={() => blocksCommonValues.animatedValues.currentUserSeated.setValue(0)}
                containerStyle={styles.ButtonContainer}
              />
            </View>
            <View style={styles.Column}>
              <Button
                title={'Set Tourney'}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.SpinButton}
                onPress={() => blocksCommonValues.animatedValues.isTourney.setValue(1)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'Set Not Tourey'}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.SpinButton}
                onPress={() => blocksCommonValues.animatedValues.isTourney.setValue(0)}
                containerStyle={styles.ButtonContainer}
              />
            </View>
          </UseCase>
        </ScrollView>
      </View>
    </View>
  )
})
