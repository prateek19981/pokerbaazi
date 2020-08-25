import React, { useRef, useMemo } from 'react'
import { storiesOf } from '@storybook/react-native'
import { colors } from '@theme'
import { Button } from 'react-native-elements'
import { CardsDealing } from '../../../app/screens/table-main/components/animation-cards-dealing/cards-dealing'
import { userCoordenates } from '../../../app/screens/table-main/components/animation-cards-dealing/cards-dealing.styles'
import { BankComponent } from '../../../app/screens/table-main/components/animation-chips-dealing/bank-component'
import { MoveChips } from '../../../app/screens/table-main/components/animation-chips-dealing/move-chips'
import { OpenCards } from '../../../app/screens/table-main/components'
import { userPositions, chipPositions, _bankPosition } from '../../../app/screens/table-main/components/animation-chips-dealing/chip.style'

import { StyleSheet, Animated, Text, View } from 'react-native'

const GardCount = 16
const CardsArr = [
  { card: '3S' },
  { card: '4S' },
  { card: 'QH' },
  { card: 'AH' },
  { card: '8H' },
]

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black
  },
  row: {
    flexDirection: 'row',
  },
  button: {
    margin: 5,
  },
  buttonTitle: {
    fontSize: 12,
  }
})

storiesOf('Poker Story', module).add('Table Animations', () => {
  let BankRef = useRef(null).current
  let ChipRef = useRef(null).current
  const CardsBetRef = useRef(null)
  const CardsDealPosition = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const CardsDealtRefs = useRef([]).current
  const CardsDealt = useMemo(() => {
    const result = []
    for (let i = 0; i < GardCount; i++) {
      result.push(
        <CardsDealing
          key={`animation-${i}`}
          ref={ref => CardsDealtRefs.push(ref)}
          position={CardsDealPosition}
          userPosition={userCoordenates(i)}
          delay={300 * i}
        />)
    }
    return result
  }, [])

  const startCardsDealing = () => {
    CardsDealtRefs.forEach((item) => {
      if (item) item.startCardsDealing(100, 5)
    })
  }

  const resetCardsDealing = () => {
    CardsDealtRefs.forEach((item) => {
      if (item) item.resetCardsDealing()
    })
  }

  return (
    <View style={styles.Container}>
      <View style={{ position: 'absolute', top: 20, left: 10 }}>
        <View style={styles.row}>
          <Button
            title={'Cards Dealt'}
            titleStyle={styles.buttonTitle}
            onPress={() => startCardsDealing()}
            containerStyle={styles.button}
          />
          <Button
            title={'Cards Dealt Reset'}
            titleStyle={styles.buttonTitle}
            onPress={() => resetCardsDealing()}
            containerStyle={styles.button}
          />
        </View>
        <View style={styles.row}>
          <Button
            title="Bunk bump"
            titleStyle={styles.buttonTitle}
            onPress={() => BankRef.startBankBumpAnimation(100)}
            containerStyle={styles.button}
          />
          <Button
            title="Chip betting"
            titleStyle={styles.buttonTitle}
            onPress={() => ChipRef.betChips(0, 0, 100)}
            containerStyle={styles.button}
          />
          <Button
            title="Chip collection"
            titleStyle={styles.buttonTitle}
            onPress={() => ChipRef.collectChips(0)}
            containerStyle={styles.button}
          />
        </View>
        <View style={styles.row}>
          <Button
            title="Flop"
            titleStyle={styles.buttonTitle}
            onPress={() => CardsBetRef.current.openCards(0, CardsArr.slice(0, 3))}
            containerStyle={styles.button}
          />
          <Button
            title="Turn"
            titleStyle={styles.buttonTitle}
            onPress={() => CardsBetRef.current.openCards(0, CardsArr.slice(0, 4))}
            containerStyle={styles.button}
          />
          <Button
            title="River"
            titleStyle={styles.buttonTitle}
            onPress={() => CardsBetRef.current.openCards(0, CardsArr)}
            containerStyle={styles.button}
          />
          <Button
            title="Highlight"
            titleStyle={styles.buttonTitle}
            onPress={() => CardsBetRef.current.highlightCards(0, CardsArr.slice(1, 3))}
            containerStyle={styles.button}
          />
          <Button
            title="Reset"
            titleStyle={styles.buttonTitle}
            onPress={() => CardsBetRef.current.reset()}
            containerStyle={styles.button}
          />
        </View>
      </View>

      {CardsDealt}
      <BankComponent
        ref={ref => (BankRef = ref)}
      />
      <MoveChips
        ref={ref => (ChipRef = ref)}
        userPositions={userPositions}
        chipPositions={chipPositions}
        bankPosition={_bankPosition}
        onCollectChipsFinished={(amount) => BankRef.startBankBumpAnimation(amount)}
      />
      <OpenCards ref={CardsBetRef} />

    </View>
  )
})
