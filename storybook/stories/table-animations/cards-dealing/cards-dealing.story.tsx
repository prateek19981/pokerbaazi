import * as React from 'react'
import { useMemo, useRef } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../../views'
import { useNavigation } from '@react-navigation/native'
import { Animated } from 'react-native'
import { CardsDealing } from './cards-dealing'
import { styles, userCoordenates } from './cards-dealing.styles'
import { colors } from '@theme'
import { Button } from 'react-native-elements'
import { Device } from '@utils'

declare const module

export const CardsDealingStory: React.FunctionComponent = () => {
  const ANIMATION_COUNT = 16
  const navigation = useNavigation()
  const position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current

  const refs = useRef([]).current
  const animations = useMemo(() => {
    const result = []
    for (let i = 0; i < ANIMATION_COUNT; i++) {
      result.push(
        <CardsDealing
          key={`animation-${i}`}
          ref={ref => refs.push(ref)}
          position={position}
          userPosition={userCoordenates(i)}
          delay={300 * i}
        />)
    }
    return result
  }, [])

  const startAnimations = () => {
    refs.forEach((item) => {
      if (item) item.startCardsDealing(100, 5)
    })
  }

  const resetAnimations = () => {
    refs.forEach((item) => {
      if (item) item.resetCardsDealing()
    })
  }

  return (
    <Story>
      <Button title={'Start'} onPress={() => startAnimations()}/>
      <Button buttonStyle={styles.buttonStyle} title={'Reset'} onPress={() => resetAnimations()}/>
      <UseCase style={{ height: Device.windowHeight - 150, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.palette.black }}>
        {animations}
      </UseCase>
    </Story>
  )
}

storiesOf('Poker Story', module)
  .add('Test Cards dealing Animation', () => (<CardsDealingStory/>))
