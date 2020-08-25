import * as React from 'react'
import { useMemo, useRef } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { useNavigation } from '@react-navigation/native'
import { Animated, Text, TouchableOpacity, View } from 'react-native'
import { WinnerAnimation } from './winner-animation'
import { colors } from '@theme'
import { Button } from 'react-native-elements'

declare const module

const positionsArray = [
  { x: 0, y: 0 },
  { x: 10, y: 40 },
  { x: 20, y: 20 },
  { x: 10, y: 25 },
  { x: 20, y: 40 },
  { x: 30, y: 30 },
  { x: 40, y: 20 },
  { x: 30, y: 0 }
]

export const WinnerAnimationStory: React.FunctionComponent = () => {
  const ANIMATION_COUNT = 1
  const navigation = useNavigation()
  const position = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current
  const winnerTimestamp = 0
  const refs = useRef([]).current

  const winnerAnimationStarted = () => console.log('winner started')
  const winnerAnimationFinished = () => console.log('winner finished')

  const animations = useMemo(() => {
    const result = []
    for (let i = 0; i < ANIMATION_COUNT; i++) {
      result.push(<WinnerAnimation
        key={`animation-${i}`}
        ref={ref => refs.push(ref)} userPositions={positionsArray}
        onAnimationStart={winnerAnimationStarted}
        onAnimationEnd={winnerAnimationFinished}
      />)
    }
    return result
  }, [])

  const startAllAnimations = () => {
    refs.forEach((item) => {
      if (item) item.startWinnerAnimation(winnerTimestamp, 0, 100)
    })
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {animations}
      <TouchableOpacity
        onPress={() => startAllAnimations()}
        style={{
          marginHorizontal: 5,
          paddingHorizontal: 5,
          paddingVertical: 5,
          backgroundColor: colors.palette.blue04,
          borderRadius: 8,
          marginTop: 50,
        }}
      >
        <Text style={{ color: colors.palette.white }}>Start Winner</Text>
      </TouchableOpacity>
    </View>
  )
}

storiesOf('Poker Story', module)
  .add('Test Winner Animation', () => (<WinnerAnimationStory/>))
