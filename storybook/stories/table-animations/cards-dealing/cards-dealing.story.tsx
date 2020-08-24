import * as React from 'react'
import { useMemo, useRef } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../../views'
import { useNavigation } from '@react-navigation/native'
import { Animated } from 'react-native'
import { CardsDealing } from './cards-dealing'
import { userCoordenates } from './cards-dealing.styles'
import { colors } from '@theme'
import { Button } from 'react-native-elements'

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

  const startAllAnimations = () => {
    refs.forEach((item) => {
      // console.log('Item: ', item)

      // 1. Start-to-end animation
      // 2. Mid-to-end animation
      // 3. Immediate update

      if (item) item.startWinnerAnimation(100, 5)
    })
  }

  return (
    <Story>
      <UseCase style={{ flex: 1, alignItems: 'center', backgroundColor: colors.palette.black }}>
        {animations}
        <Button onPress={() => startAllAnimations()}>Start</Button>
      </UseCase>
    </Story>
  )
}

storiesOf('Poker Story', module)
  .add('Test Cards dealing Animation', () => (<CardsDealingStory/>))
