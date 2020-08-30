import React, { useRef, useMemo } from 'react'
import { Animated, View } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Button } from 'react-native-elements'
import { AnimationTiming, AnimationOpenCards, AnimationMoveChips, AnimationDealCards, AnimationWinner, AnimatedPlayerImage, AnimatedPlayerBadge, Dealer } from '../../../app/screens/table-main/components'

import { styles } from "./table-animations.styles"
import { Device } from '@utils'

export const bankPosition = {
  x: new Animated.Value(0),
  y: new Animated.Value(-160),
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
  { x: 30, y: 0 }
]
const spinnerPosition = { x: 0, y: 0 }
const userInfo = {
  seatId: 1,
  userName: 'User',
  avatarId: 1325235,
  avatarImage: null,
  caption: 'call',
  betAmount: 299
}
const position = {
  x: new Animated.Value(Device.screenWidth / 2),
  y: new Animated.Value(Device.screenHeight / 4),
}
storiesOf('Poker Story', module).add('Table Animations', () => {
  const chipRef = useRef(null)
  const spinnerRef = useRef(null)
  const playerImageRef = useRef(null)
  const playerBadgeRef = useRef(null)
  const cardsBetRef = useRef(null)
  const dealerRef = useRef(null)
  let dealCardsRef = useRef(null).current
  const cardsDealPosition = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const winnerRefs = useRef([]).current
  const winnerAnimationStarted = () => console.log('winner started')
  const winnerAnimationFinished = () => console.log('winner finished')
  const startAllAnimations = () => {
    winnerRefs.forEach((item) => {
      if (item) item.startWinnerAnimation(winnerTimestamp, 0, 100)
    })
  }
  const winners = useMemo(() => {
    const result = []
    for (let i = 0; i < winnerCount; i++) {
      result.push(<AnimationWinner
        key={`animation-${i}`}
        ref={ref => winnerRefs.push(ref)}
        userPositions={usersPositions}
        onAnimationStart={winnerAnimationStarted}
        onAnimationEnd={winnerAnimationFinished}
      />)
    }
    return result
  }, [])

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

  const onChangeStatus = (time, status) => {
    playerImageRef.current.setStatus(time, status)
    playerBadgeRef.current.setStatus(time, status)

    const turn = status === 'fold' ? 'fold' : 'none'
    playerBadgeRef.current.setTurn(time, turn)
  }

  const onChangeTurn = (time, turn) => {
    playerBadgeRef.current.setTurn(time, turn)

    const status = turn === 'fold' ? 'fold' : 'none'

    playerImageRef.current.setStatus(time, status)
    playerBadgeRef.current.setStatus(time, status)
  }

  const dealCards = [
    { userPositionId: 5, cards: ['BK', 'BK'] },
    { userPositionId: 7, cards: ['BK', 'BK'] },
    { userPositionId: 2, cards: ['BK', 'BK'] },
    { userPositionId: 3, cards: ['3S', '3S'] },
    { userPositionId: 8, cards: ['BK', 'BK'] },
    { userPositionId: 4, cards: ['BK', 'BK'] },
    { userPositionId: 1, cards: ['BK', 'BK'] }
  ]

  return (
    <View style={styles.Container}>
      <View style={styles.Buttons}>
        <View style={styles.Row}>
          <Button
            title={'Cards Dealt'}
            titleStyle={styles.ButtonTitle}
            onPress={() => dealCardsRef.dealCards(0, dealCards)}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title={'Dealt 50%'}
            titleStyle={styles.ButtonTitle}
            onPress={() => dealCardsRef.dealCards(1250, dealCards)}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title={'Open'}
            titleStyle={styles.ButtonTitle}
            onPress={() => dealCardsRef.openCards(0, 5, ['3S', '4S'])}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title={'Open 50%'}
            titleStyle={styles.ButtonTitle}
            onPress={() => dealCardsRef.openCards(250, 2, ['3S', '4S'])}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title={'Reset'}
            titleStyle={styles.ButtonTitle}
            onPress={() => dealCardsRef.resetCards(0)}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Row}>
          <Button
            title="Bet"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => chipRef.current.betChips(0, [{
              userPositionId: 1,
              amount: 100
            }, {
              userPositionId: 5,
              amount: 1000
            }, {
              userPositionId: 3,
              amount: 1000
            }, {
              userPositionId: 0,
              amount: 1000
            }])}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Collect 2"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => chipRef.current.collectChips(0, [2000, 1100])}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Win"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => chipRef.current.winChips(0, [{
              userPositionId: 3,
              amount: 700
            }, {
              userPositionId: 0,
              amount: 400
            }], 1)}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Win 2"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => chipRef.current.winChips(0, [{
              userPositionId: 1,
              amount: 300
            }, {
              userPositionId: 5,
              amount: 1700
            }], 0)}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Reset"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => chipRef.current.reset()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Row}>
          <Button
            title="Flop"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => cardsBetRef.current.openCards(0, cardsArr.slice(0, 3))}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Turn"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => cardsBetRef.current.openCards(0, cardsArr.slice(0, 4))}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="River"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => cardsBetRef.current.openCards(0, cardsArr)}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Highlight"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => cardsBetRef.current.highlightCards(0, cardsArr.slice(1, 3))}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Reset"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => cardsBetRef.current.reset()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Row}>
          <Button
            title="Start Winner"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => startAllAnimations()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Row}>
          <Button
            title="Start AnimationTiming"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => spinner(3000, 0, 12)}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Stop AnimationTiming"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => spinnerAbort()}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Row}>
          <Button
            title="SitOut"
            onPress={() => onChangeStatus(0, 'sitOut')}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Disconnected"
            onPress={() => onChangeStatus(0, 'disconnected')}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="WaitForBB"
            onPress={() => onChangeStatus(0, 'WaitForBB')}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Clear user"
            onPress={() => onChangeUser(0, null)}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="clear"
            onPress={() => onChangeTurn(0, 'none')}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Row}>
          <Button
            title="call"
            onPress={() => onChangeTurn(0, 'call')}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="fold"
            onPress={() => onChangeTurn(0, 'fold')}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="raise"
            onPress={() => onChangeTurn(0, 'raise')}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="allin"
            onPress={() => onChangeTurn(0, 'allin')}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Dealer show"
            onPress={() => dealerShow(0, 0)}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Dealer hide"
            onPress={() => dealerHide(0)}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Dealer move"
            onPress={() => dealerMove(0, 3)}
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
      </View>
      <View style={styles.Content}>
        <View style={{ position: 'absolute', left: 200 }}>
          <AnimationDealCards
            numberOfSeats={8}
            numberOfCards={2}
            userPositions={userPositions}
            ref={ref => (dealCardsRef = ref)}
          />
        </View>
        {winners}
        <AnimationMoveChips
          ref={chipRef}
          userPositions={userPositions}
          bankPosition={bankPosition}
        />
        <AnimationOpenCards ref={cardsBetRef} />
        <AnimationTiming
          ref={spinnerRef}
          userPositions={usersPositions}
          onAnimationStart={spinnerAnimationStartCallBack}
          onAnimationEnd={spinnerAnimationEndCallback}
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
        <Dealer
          ref={dealerRef}
          dealPositions={usersPositions}
        />
      </View>
    </View>
  )
})
