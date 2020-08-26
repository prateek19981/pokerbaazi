import React, { useRef, useMemo } from 'react'
import { Animated, View } from 'react-native'
import { storiesOf } from '@storybook/react-native'
import { Button } from 'react-native-elements'
import { userCoordenates } from '../../../app/screens/table-main/components/animation-cards-dealing/animation-cards-dealing.styles'
import { AnimationTiming, AnimationOpenCards, AnimationMoveChips, AnimationCardsDealing, AnimationWinner, AnimatedPlayerImage, AnimatedPlayerBadge } from '../../../app/screens/table-main/components'
import { userPositions, chipPositions, BankCoordinates } from '../../../app/screens/table-main/components/animation-chips-dealing/chip.style'

import { styles } from "./table-animations.styles"
import { Device } from '@utils'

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
const winnersPositions = [
  { x: 0, y: 0 },
  { x: 10, y: 40 },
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
  let bankRef = useRef(null).current
  let chipRef = useRef(null).current
  const spinnerRef = useRef(null)
  const playerImageRef = useRef(null)
  const playerBadgeRef = useRef(null)
  const cardsBetRef = useRef(null)
  const cardsDealPosition = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const cardsDealtRefs = useRef([]).current
  const cardsDealt = useMemo(() => {
    const result = []
    for (let i = 0; i < gardCount; i++) {
      result.push(
        <AnimationCardsDealing
          key={`animation-${i}`}
          ref={ref => cardsDealtRefs.push(ref)}
          userPosition={userCoordenates(i)}
          delay={300 * i}
        />)
    }
    return result
  }, [])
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
        userPositions={winnersPositions}
        onAnimationStart={winnerAnimationStarted}
        onAnimationEnd={winnerAnimationFinished}
      />)
    }
    return result
  }, [])

  const startCardsDealing = () => {
    cardsDealtRefs.forEach((item) => {
      if (item) item.startCardsDealing(100, 5)
    })
  }
  const resetCardsDealing = () => {
    cardsDealtRefs.forEach((item) => {
      if (item) item.resetCardsDealing()
    })
  }
  const spinner = (time, position, onAnimationStart, onAnimationEnd) => {
    spinnerRef.current && spinnerRef.current.startTimerAnimation(time, position, onAnimationStart, onAnimationEnd)
  }

  const spinnerAbort = () => {
    spinnerRef.current && spinnerRef.current.abort()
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

  return (
    <View style={styles.Container}>
      <View style={styles.Buttons}>
        <View style={styles.Row}>
          <Button
            title={'Cards Dealt'}
            titleStyle={styles.ButtonTitle}
            onPress={() => startCardsDealing()}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title={'Cards Dealt Reset'}
            titleStyle={styles.ButtonTitle}
            onPress={() => resetCardsDealing()}
            buttonStyle={styles.Button}
            containerStyle={styles.ButtonContainer}
          />
        </View>
        <View style={styles.Row}>
          <Button
            title="Bunk bump"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => bankRef.startBankBumpAnimation(100)}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Chip betting"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => chipRef.betChips(0, 0, 100)}
            containerStyle={styles.ButtonContainer}
          />
          <Button
            title="Chip collection"
            titleStyle={styles.ButtonTitle}
            buttonStyle={styles.Button}
            onPress={() => chipRef.collectChips(0)}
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
            onPress={() => spinner(12, spinnerPosition, spinnerAnimationStartCallBack, spinnerAnimationEndCallback)}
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
        </View>
      </View>
      <View style={styles.Content}>
        {cardsDealt}
        {winners}
        <AnimationMoveChips
          ref={ref => (bankRef = ref)}
          bankCoordinates={BankCoordinates}
          isBankComponent={true}
        />
        <AnimationMoveChips
          ref={ref => (chipRef = ref)}
          userPositions={userPositions}
          chipPositions={chipPositions}
          bankCoordinates={BankCoordinates}
          onCollectChipsFinished={(amount) => bankRef.startBankBumpAnimation(amount)}
        />
        <AnimationOpenCards ref={cardsBetRef} />
        <AnimationTiming ref={spinnerRef}/>
        <AnimatedPlayerImage
          ref={playerImageRef}
          position={position}
          onPress={() => onChangeUser(0, userInfo)}
        />
        <AnimatedPlayerBadge
          ref={playerBadgeRef}
          position={position}
        />
      </View>
    </View>
  )
})
