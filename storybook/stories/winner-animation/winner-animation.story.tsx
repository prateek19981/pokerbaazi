import * as React from 'react'
import { useMemo, useRef } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { useNavigation } from '@react-navigation/native'
import { Animated } from 'react-native'
import { WinnerAnimation } from './winner-animation'
import { colors } from '@theme'
import { Button } from 'react-native-elements'

declare const module

// TODO: Fix typings for startWinnerAnimation
// TODO: Reduce particle image size (currently 120x120)

// TODO: Fix particle movement speed (check interval formula) +-
// TODO: Add particle scale animation +
// TODO: Add particle scale animation +

export const WinnerAnimationStory: React.FunctionComponent = () => {
  const ANIMATION_COUNT = 1
  const navigation = useNavigation()
  const position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const winnerTimestamp = 0
  const refs = useRef([]).current
  const animations = useMemo(() => {
    const result = []
    for (let i = 0; i < ANIMATION_COUNT; i++) {
      result.push(<WinnerAnimation key={`animation-${i}`} ref={ref => refs.push(ref)} position={position}/>)
    }
    return result
  }, [])

  const startAllAnimations = () => {
    const duration = 5000 - winnerTimestamp
    refs.forEach((item) => {
      // console.log('Item: ', item)

      // 1. Start-to-end animation
      // 2. Mid-to-end animation
      // 3. Immediate update

      if (item) item.startWinnerAnimation(100, 5, winnerTimestamp)
    })
  }

  return (
    <Story>
      <UseCase style={{ flexWrap: 'wrap', flexDirection: 'row' }}>
        {animations}
        <Button onPress={() => startAllAnimations()}>Start</Button>
      </UseCase>
    </Story>
  )
}

storiesOf('Poker Story', module)
  .add('Test Winner Animation', () => (<WinnerAnimationStory/>))
