import React, { useMemo, useRef } from 'react'
import { Animated, ScrollView, View } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Button } from 'react-native-elements'
import {
  AnimatedPlayerBadge,
  AnimatedPlayerImage,
  AnimationDealCards,
  AnimationDealer,
  AnimationMoveChips,
  AnimationOpenCards,
  AnimationTiming,
  AnimationWinner,
} from '../../../app/screens/table-game/animations'
import { getPlayerPoints } from '../../../app/screens/table-game/import/get-player-points'

import { styles } from './table-animations.styles'
import { Device } from '@utils'
import { UseCase } from '../../views'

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

const dealPoint = {
  x: 200,
  y: 200,
}

const gardCount = 16
const cardsArr = [
  { card: '3S' },
  { card: '4S' },
  { card: 'QH' },
  { card: 'AH' },
  { card: '8H' },
]
const winnerCount = 1
const winnerTimestamp = 0
const usersPositions = [
  { x: 0, y: 0 },
  { x: 10, y: 50 },
  { x: 20, y: 20 },
  { x: 10, y: 25 },
  { x: 20, y: 40 },
  { x: 30, y: 30 },
  { x: 40, y: 20 },
  { x: 30, y: 0 },
]
const spinnerPosition = { x: 0, y: 0 }
const userInfo = {
  seatId: 1,
  userName: 'User',
  avatarId: 1325235,
  avatarImage: null,
  caption: 'call',
  betAmount: 299,
}
const position = {
  x: new Animated.Value(Device.screenWidth / 2),
  y: new Animated.Value(Device.screenHeight / 10),
}

const statuses = ['none', 'sitOut', 'disconnected', 'WaitForBB']
const turns = ['none', 'call', 'fold', 'raise', 'allin']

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

  const points = useMemo(() => getPlayerPoints(8, 500), [])

  const cardsDealPosition = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const winnerRefs = useRef([]).current
  const winnerAnimationStarted = () => console.log('winner started')
  const winnerAnimationFinished = () => console.log('winner finished')
  const startAllAnimations = () => {
    winnerRefs.forEach((item) => {
      if (item) item.startWinnerAnimation(winnerTimestamp, 0, 100)
    })
  }

  const winnerReset = () => {
    winnerRefs.forEach((item) => {
      if (item) item.reset()
    })
  }

  const winners = useMemo(() => {
    const result = []
    for (let i = 0; i < winnerCount; i++) {
      result.push(<AnimationWinner
        key={`animation-${i}`}
        ref={ref => winnerRefs.push(ref)}
        userPositions={userPositions}
        onAnimationStart={winnerAnimationStarted}
        onAnimationEnd={winnerAnimationFinished}
      />)
    }
    return result
  }, [winnerRefs])

  const spinner = (time, userPositionId, seconds) => {
    spinnerRef.current && spinnerRef.current.showTiming(time, userPositionId, seconds)
  }

  const spinnerAbort = () => {
    spinnerRef.current && spinnerRef.current.abort()
  }

  const dealerShow = (time, dealPositionId) => {
    dealerRef.current && dealerRef.current.show(time, dealPositionId)
  }

  const dealerHide = (time) => {
    dealerRef.current && dealerRef.current.hide(time)
  }

  const dealerMove = (time, dealPositionId) => {
    dealerRef.current && dealerRef.current.move(time, dealPositionId)
  }

  const spinnerAnimationStartCallBack = () => console.log('spinner start')
  const spinnerAnimationEndCallback = () => console.log('spinner end')

  const onChangeUser = (time, user) => {
    playerImageRef.current.setUser(time, user)
    playerBadgeRef.current.setUser(time, user)
  }

  const onChangeStatus = () => {
    const index = statuses.findIndex(el => el === self.status)

    if (index !== -1) {
      const nextIndex = index + 1 >= statuses.length ? 0 : index + 1
      const status = statuses[nextIndex]
      playerImageRef.current.setStatus(0, status)
      playerBadgeRef.current.setStatus(0, status)

      const turn = status === 'fold' ? 'fold' : 'none'
      playerBadgeRef.current.setTurn(0, turn)
      self.status = status
    }
  }

  const onChangeTurn = () => {
    const index = turns.findIndex(el => el === self.turn)

    if (index !== -1) {
      const nextIndex = index + 1 >= turns.length ? 0 : index + 1
      const turn = turns[nextIndex]

      playerBadgeRef.current.setTurn(0, turn)

      const status = turn === 'fold' ? 'fold' : 'none'

      playerImageRef.current.setStatus(0, status)
      playerBadgeRef.current.setStatus(0, status)
      self.turn = turn
    }
  }

  return (
    <View style={styles.Container}>
      <View style={styles.Content}>
        <AnimationDealCards
          dealPoint={dealPoint}
          numberOfSeats={8}
          numberOfCards={2}
          cardPositions={seats}
          ref={ref => (dealCardsRef = ref)}
        />
        <AnimationMoveChips
          ref={chipRef}
          userPositions={userPositions}
          bankPosition={bankPosition}
        />
        <AnimationOpenCards ref={cardsBetRef}/>
        {winners}
        <AnimationTiming
          ref={spinnerRef}
          points={points}
        />
        <AnimatedPlayerImage
          ref={playerImageRef}
          position={position}
          onPress={() => onChangeUser(0, userInfo)}
        />
        <AnimatedPlayerBadge
          ref={playerBadgeRef}
          position={position}
        />

        <AnimationDealer
          ref={dealerRef}
          dealPositions={seats}
        />
      </View>
      <View style={styles.Buttons}>
        <ScrollView
        >
          <UseCase text="Should play winner animation">
            <View style={styles.Column}>
              <Button
                title="Winner"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => startAllAnimations()}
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
                onPress={() => dealCardsRef.dealCards(0, [1, 7, 3, 4, 5], 2, {
                  seatId: 1,
                  cards: ['3S', '4S']
                })}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'Dealt 50%'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.dealCards(1250, [1, 7, 3, 4, 5], 2, {
                  seatId: 1,
                  cards: ['3S', '4S']
                })}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'Open'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.openCards(0, 4, ['3S', '4S'])}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title={'Open 50%'}
                titleStyle={styles.TableButtonTitle}
                onPress={() => dealCardsRef.openCards(250, 7, ['3S', '4S'])}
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
          <UseCase text={'Should play chips bet animation'}>
            <View style={styles.Column}>
              <Button
                title="Chips Bet"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.betChips(0, [{
                  userPositionId: 1,
                  amount: 100,
                }, {
                  userPositionId: 5,
                  amount: 1000,
                }, {
                  userPositionId: 3,
                  amount: 1000,
                }, {
                  userPositionId: 0,
                  amount: 1000,
                }])}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Chips Collect"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.collectChips(0, [2000, 1100])}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Win 1"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.winChips(0, [{
                  userPositionId: 3,
                  amount: 700,
                }, {
                  userPositionId: 0,
                  amount: 400,
                }], 1)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Win 2"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.winChips(0, [{
                  userPositionId: 1,
                  amount: 300,
                }, {
                  userPositionId: 5,
                  amount: 1700,
                }], 0)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Reset"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => chipRef.current.reset()}
                containerStyle={styles.ButtonContainer}
              />
            </View>
          </UseCase>
          <UseCase text={'Should play card animation'}>
            <View style={styles.Column}>
              <Button
                title="Flop"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.openCards(0, cardsArr.slice(0, 3))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Turn"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.openCards(0, cardsArr.slice(0, 4))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="River"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.openCards(0, cardsArr)}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Highlight"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.highlightCards(0, cardsArr.slice(1, 3))}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Reset"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => cardsBetRef.current.reset()}
                containerStyle={styles.ButtonContainer}
              />
            </View>
          </UseCase>
          <UseCase text={'Should play spinner animation'}>
            <View style={styles.Column}>
              <Button
                title="Timing"
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                onPress={() => spinner(3000, Math.round(Math.random() * 7), 12)}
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
          <UseCase text={'Should play player animation'}>
            <View style={styles.Column}>
              <Button
                title="Toggle Status"
                onPress={() => onChangeStatus()}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Toggle Action"
                onPress={() => onChangeTurn()}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Take Seat"
                onPress={() => onChangeUser(0, userInfo)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Leave Seat"
                onPress={() => onChangeUser(0, null)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
            </View>
          </UseCase>
          <UseCase text={'Should play dealer animation'}>
            <View style={styles.Column}>
              <Button
                title="Dealer Move"
                onPress={() => dealerMove(0, 0)}
                titleStyle={styles.TableButtonTitle}
                buttonStyle={styles.Button}
                containerStyle={styles.ButtonContainer}
              />
              <Button
                title="Dealer Show"
                onPress={() => dealerShow(0, 0)}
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
            </View>
          </UseCase>
        </ScrollView>
      </View>
    </View>
  )
})
