import React, { useMemo, useState, useRef, useEffect } from 'react'
import { Animated, Image, ScrollView, View } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Button } from 'react-native-elements'
import {
  BlockDealCards,
  BlockDealer,
  BlockMoveChips,
  BlockOpenCards,
  BlockPlayerBadge,
  BlockPlayerImage,
  BlockTiming,
  BlockWinner,
} from '../../../app/screens/poker-table-view/blocks'
import { useGamePoints } from '../../../app/screens/poker-table-view/import/use-game-points'

import { styles } from './table-animations.styles'
import { Device } from '@utils'
import { UseCase } from '../../views'
import { images } from '../../../app/screens/poker-table-view/poker-table-view.images'

export const bankPosition = {
  x: new Animated.Value(0),
  y: new Animated.Value(-100),
}

export const userPositions = [
  { x: new Animated.Value(122), y: new Animated.Value(135) },
  { x: new Animated.Value(-27), y: new Animated.Value(210) },
  { x: new Animated.Value(-118), y: new Animated.Value(135) },
  { x: new Animated.Value(-118), y: new Animated.Value(10) },
  { x: new Animated.Value(-118), y: new Animated.Value(-148) },
  { x: new Animated.Value(30), y: new Animated.Value(-253) },
  { x: new Animated.Value(122), y: new Animated.Value(-148) },
  { x: new Animated.Value(122), y: new Animated.Value(10) },
]

export const seats = [
  { x: new Animated.Value(122), y: new Animated.Value(135) },
  { x: new Animated.Value(-27), y: new Animated.Value(210) },
  { x: new Animated.Value(-118), y: new Animated.Value(135) },
  { x: new Animated.Value(-118), y: new Animated.Value(10) },
  { x: new Animated.Value(-118), y: new Animated.Value(-148) },
  { x: new Animated.Value(30), y: new Animated.Value(-253) },
  { x: new Animated.Value(122), y: new Animated.Value(-148) },
  { x: new Animated.Value(122), y: new Animated.Value(10) },
]
const dealCards = [
  { userPositionId: 5, cards: ['BK', 'BK'] },
  { userPositionId: 7, cards: ['BK', 'BK'] },
  { userPositionId: 2, cards: ['BK', 'BK'] },
  { userPositionId: 3, cards: ['3S', '3S'] },
  // { userPositionId: 6, cards: ['BK', 'BK'] },
  { userPositionId: 4, cards: ['BK', 'BK'] },
  { userPositionId: 1, cards: ['BK', 'BK'] },
  { userPositionId: 0, cards: ['BK', 'BK'] },
]

const cardsArr = [
  '3S', '4S', 'QH', 'AH', '8H'
  // { card: '3S' },
  // { card: '4S' },
  // { card: 'QH' },
  // { card: 'AH' },
  // { card: '8H' },
]

const userInfo = {
  seatId: 1,
  userName: 'User',
  avatarId: 1325235,
  avatarImage: null,
  caption: 'call',
  betAmount: 299,
}

const statuses = ['sitOut', 'disconnected', 'WaitForBB', 'none']
const turns = ['call', 'check', 'fold', 'raise', 'allin', 'extraTimer', 'disconnectTime', 'waitingForBlind', 'none']

storiesOf('Poker Story', module).add('Table Animations', () => {
  const chipRef = useRef(null)
  const spinnerRef = useRef(null)
  const playerImageRef = useRef(null)
  const playerBadgeRef = useRef(null)
  const cardsBetRef = useRef(null)
  const dealerRef = useRef(null)
  let dealCardsRef = useRef(null).current
  const self = useRef({
    status: 'none',
    turn: 'none',
  }).current

  const [ready, setReady] = useState(false)
  const [seats, setSeats] = useState(0)
  const [cards, setCards] = useState(2)
  const points = useGamePoints(ready, 1)

  useEffect(() => {
    if (!ready) {

      points.initialize(8, 500)
      points.shiftSeats(0, 0, 0)
      points.shiftPoint(0, points.timing[0])
      points.shiftPoint(1, points.winner[0])
      points.shiftPoint(6, points.winner[1])
      points.shiftPoint(1, points.winner[2])
      points.shiftPoint(0, points.dealer[0])
      points.shiftPoint(0, points.dealer[1])

      setSeats(8)
      setCards(8)
      setReady(true)

    }
  }, [points, ready])

  // useMemo(() => points.initialize(8, 500), [])

  const cardsDealPosition = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const winnerRefs = useRef(null)
  const winnerAnimationStarted = () => console.log('winner started')
  const winnerAnimationFinished = () => console.log('winner finished')
  const startAllAnimations = (time) => {
    winnerRefs.current.start(
      time,
      [
        { seatId: 1, profit: 1000 },
        { seatId: 2, profit: 200 },
        { seatId: 4, profit: 400 },
      ]
    )
  }

  const winnerReset = () => {
    winnerRefs.current.reset()
  }

  const spinner = (time, userPositionId, seconds) => {
    spinnerRef.current && spinnerRef.current.show(time, userPositionId, seconds)
  }

  const spinnerAbort = () => {
    spinnerRef.current && spinnerRef.current.hide()
  }

  const dealerShow = (time, dealPositionId) => {
    dealerRef.current && dealerRef.current.show(time, dealPositionId)
  }

  const dealerHide = (time) => {
    dealerRef.current && dealerRef.current.hide(time)
  }

  const spinnerAnimationStartCallBack = () => console.log('spinner start')
  const spinnerAnimationEndCallback = () => console.log('spinner end')

  const onChangeUser = (time, seatId, user) => {

  }

  const userHide = (time) => {
    playerBadgeRef.current.hide(0, 1)
    playerImageRef.current.hide(0, 1)
  }
  const userShow = () => {
    const users = {
      seatId: 1,
      userName: 'User Show',
      avatarId: 1325235,
      avatarImage: null,
      caption: 'call',
      balance: 300,
    }
    playerImageRef.current.show(0, users)
    playerBadgeRef.current.show(0, users)
  }

  const userInit = (time) => {
    const users = [
      {
        seatId: 1,
        userName: 'User',
        avatarId: 1325235,
        avatarImage: null,
        caption: 'call',
        balance: 299,
      },
      {
        seatId: 5,
        userName: 'User',
        avatarId: 1325235,
        avatarImage: null,
        caption: 'call',
        balance: 299,
      },
      {
        seatId: 3,
        userName: 'User',
        avatarId: 1325235,
        avatarImage: null,
        caption: 'call',
        balance: 299,
      }
    ]
    playerImageRef.current.init(time, users)
    playerBadgeRef.current.init(time, users)
  }

  const onChangeStatus = (time, seatId) => {
    const index = statuses.findIndex(el => el === self.status)

    if (index !== -1) {
      const nextIndex = index + 1 >= statuses.length ? 0 : index + 1
      const status = statuses[nextIndex]
      playerImageRef.current.status(time, seatId, status)
      playerBadgeRef.current.status(time, 1, status)

      const turn = status === 'fold' ? 'fold' : 'none'
      playerBadgeRef.current.turn(time, seatId, turn)
      self.status = status
    }
  }

  const onChangeTurn = (time, seatId) => {
    const index = turns.findIndex(el => el === self.turn)

    if (index !== -1) {
      const nextIndex = index + 1 >= turns.length ? 0 : index + 1
      const turn = turns[nextIndex]

      const status = turn === 'fold' ? 'fold' : 'none'
      playerImageRef.current.status(time, seatId, status)
      playerBadgeRef.current.turn(0, seatId, turn)
      self.turn = turn
    }
  }

  const chipsBet = (time) => {
    chipRef.current.betChips(time, [{
      seatId: 1,
      amount: 100,
    }, {
      seatId: 5,
      amount: 1000,
    }, {
      seatId: 3,
      amount: 1000,
    }, {
      seatId: 0,
      amount: 1000,
    }])
  }

  const chipsWin = (time) => {
    chipRef.current.winChips(time, [{
      seatId: 1,
      winAmount: 300,
    }, {
      seatId: 5,
      winAmount: 1700,
    }])
  }

  return ready && (
    <View style={styles.Container}>
      <View style={styles.Content}>
        <Image style={styles.TableBackground} source={images.Desk} fadeDuration={0} resizeMode={'contain'} />
        <BlockDealCards
          points={points}
          numberOfSeats={8}
          numberOfCards={2}
          ref={ref => (dealCardsRef = ref)}
        />
        <BlockMoveChips
          ref={chipRef}
          points={points}
        />
        <BlockOpenCards ref={cardsBetRef}/>
        <BlockWinner
          ref={winnerRefs}
          points={points}
        />
        <BlockPlayerImage
          ref={playerImageRef}
          points={points}
          onPress={(user) => console.log(user)}
        />
        <BlockPlayerBadge
          ref={playerBadgeRef}
          points={points}
          onPress={(user) => console.log(user)}
        />
        <BlockTiming
          ref={spinnerRef}
          points={points}
        />
        <BlockDealer
          ref={dealerRef}
          points={points}
        />
      </View>
      <View style={styles.Buttons}>
        <ScrollView
        >
          <UseCase text="Should play winner animation">
            <View style={styles.Column}>
              <Button
                title="Winner null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => startAllAnimations(null)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Winner 0"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => startAllAnimations(0)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Winner 50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => startAllAnimations(2500)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Reset"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => winnerReset()}
                containerStyle={styles.ButtonContainer}
              />
            </View>
          </UseCase>
          <UseCase text="Should play deal cards animation">
            <View style={styles.Column}>
              <Button
                title={'Deal Cards'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.dealCards(0, [1, 7, 3, 4, 5], 2, [{
                  seatId: 1,
                  userCards: ['3S', '4S']
                }])}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'Dealt 50%'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.dealCards(1250, [0, 1, 7, 2, 6, 3, 4, 5], 2, [{
                  seatId: 1,
                  userCards: ['3S', '4S']
                }])}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'Open'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.openCards(0, [{
                  seatId: 7,
                  bestHandCards: ['3S'],
                  userCards: ['3S', '4S']
                }])}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'Open 50%'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.openCards(250, [{
                  seatId: 7,
                  userCards: ['3S', '4S']
                }])}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'remove'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.removeCards(0, 3)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />

              <Button
                title={'Reset'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.resetCards(0)}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
          </UseCase>
          <UseCase style={{ paddingHorizontal: 10 }} text={'Should play chips bet animation'}>
            <ScrollView
              showsHorizontalScrollIndicator={false}
              horizontal={true}
            >
              <Button
                title="Chips Bet null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsBet(null)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Chips Bet 0"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsBet(0)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Chips Bet 50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsBet(75)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Update stacks"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.updatePotsAmounts(0,
                  Array(14).fill(0).map(() => Math.round(Math.random() * 1000))
                )}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Chips Collect null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.collectChips(null, [2000, 1100])}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Chips Collect 0"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.collectChips(0, [2000, 1100])}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Chips Collect 50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.collectChips(325, [2000, 1100])}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Win 1"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.winChips(0, [{
                  seatId: 3,
                  winAmount: 700,
                }])}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Win 2 null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsWin(null)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Win 2 0"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsWin(0)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Win 2 50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipsWin(575)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Reset"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.reset()}
                containerStyle={styles.ButtonContainer}
              />
            </ScrollView>
          </UseCase>
          <UseCase style={{ paddingHorizontal: 10 }} text={'Should play card animation'}>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              <Button
                title="Flop null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(null, cardsArr.slice(0, 3))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Flop 0"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(0, cardsArr.slice(0, 3))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Flop 50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(625, cardsArr.slice(0, 3))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Turn null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(null, cardsArr.slice(0, 4))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Turn 0"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(0, cardsArr.slice(0, 4))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Turn 50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(1250, cardsArr.slice(0, 4))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="River null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(null, cardsArr)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="River 0"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(0, cardsArr)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="River 50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.open(1875, cardsArr)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Highlight"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.highlight(0, cardsArr.slice(1, 3))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Reset"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.reset()}
                containerStyle={styles.ButtonContainer}
              />
            </ScrollView>
          </UseCase>
          <UseCase text={'Should play spinner animation'}>
            <View style={styles.Column}>
              <Button
                title="Timing null"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => spinner(null, Math.round(Math.random() * 7), 12)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Timing 0"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => spinner(0, Math.round(Math.random() * 7), 12)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Timing 50%"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => spinner(6000, Math.round(Math.random() * 7), 12)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Reset"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => spinnerAbort()}
                containerStyle={styles.ButtonContainer}
              />
            </View>
          </UseCase>
          <UseCase style={{ paddingHorizontal: 10 }} text={'Should play player animation'}>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              <Button
                title="Toggle Status"
                onPress={() => onChangeStatus(0, 1)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Toggle Action"
                onPress={() => onChangeTurn(0, 1)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Take Seat null"
                onPress={() => userInit(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Take Seat 0"
                onPress={() => userInit(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Take Seat 50%"
                onPress={() => userInit(100)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Leave Seat null"
                onPress={() => userHide(null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Leave Seat 0"
                onPress={() => userHide(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Leave Seat 50%"
                onPress={() => userHide(100)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="show"
                onPress={() => userShow()}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="balance"
                onPress={() => playerBadgeRef.current.balance([
                  { seatId: 1, balance: 100 }
                ])}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </ScrollView>
          </UseCase>
          <UseCase style={{ paddingHorizontal: 10 }} text={'Should play dealer animation'}>
            <ScrollView
              horizontal={true}
              showsHorizontalScrollIndicator={false}
            >
              <Button
                title="Dealer Show null"
                onPress={() => dealerShow(null, Math.round(Math.random() * 7))}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Dealer Show 0"
                onPress={() => dealerShow(0, Math.round(Math.random() * 7))}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Dealer Show 50%"
                onPress={() => dealerShow(100, Math.round(Math.random() * 7))}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Dealer Hide"
                onPress={() => dealerHide(0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </ScrollView>
          </UseCase>
        </ScrollView>
      </View>
    </View>
  )
})
