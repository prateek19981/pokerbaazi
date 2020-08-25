import React, { useRef, useMemo } from 'react'
import { storiesOf } from '@storybook/react-native'
import { colors } from '@theme'
import { Button } from 'react-native-elements'
import { CardsDealing } from '../../../app/screens/table-main/components/animation-cards-dealing/cards-dealing'
import { userCoordenates } from '../../../app/screens/table-main/components/animation-cards-dealing/cards-dealing.styles'
import { BankComponent } from '../../../app/screens/table-main/components/animation-chips-dealing/bank-component'
import { ChipDealing } from '../../../app/screens/table-main/components/animation-chips-dealing/chips-dealing'

import { StyleSheet, Animated, Text, View } from 'react-native'

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.palette.black
  }
})

storiesOf('Poker Story', module).add('Table Animations', () => {
  let BankRef = useRef(null).current
  let ChipRef = useRef(null).current
  const GARD_COUNT = 16
  const CardsDealPosition = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const CardsDealtRefs = useRef([]).current
  const CardsDealt = useMemo(() => {
    const result = []
    for (let i = 0; i < GARD_COUNT; i++) {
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
        <Button title={'Cards Dealt'} onPress={() => startCardsDealing()}/>
        <Button title={'Cards Dealt Reset'} onPress={() => resetCardsDealing()}/>
        <Button
          title="Bunk bump"
          onPress={() => BankRef.startBankBumpAnimation(100)}
        />
        <Button
          title="Chip betting"
          onPress={() => ChipRef.chipBettingAnimation(100, { x: 100, y: 200 })}
        />
        <Button
          title="Chip collection"
          onPress={() => ChipRef.chipCollectionAnimation()}
        />
      </View>
  
      {CardsDealt}
      <BankComponent
        ref={ref => (BankRef = ref)}
      />
      <ChipDealing
        ref={ref => (ChipRef = ref)}
        onChipsCollectEnd={(amount) => BankRef.startBankBumpAnimation(amount)}
      />
      
    </View>
  )
})
