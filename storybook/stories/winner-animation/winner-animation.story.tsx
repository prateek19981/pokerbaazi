import * as React from 'react'
import { useRef } from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { useNavigation } from '@react-navigation/native'
import { Animated } from 'react-native'
import { WinnerAnimation } from './winner-animation'
import { colors } from '@theme'
import {Button} from 'react-native-elements'

declare const module

// TODO: Fix typings for startWinnerAnimation
// TODO: Reduce particle image size (currently 120x120)

// TODO: Fix particle movement speed (check interval formula)
// TODO: Add particle scale animation
// TODO: Add particle scale animation

export const WinnerAnimationStory: React.FunctionComponent = () => {

  const navigation = useNavigation()
  const ref = useRef(null)
  const position = useRef(new Animated.ValueXY()).current

  // useEffect(() => {
  //   ref.current.startWinnerAnimation(100, 5)
  // }, [])

  return (
    <Story>
      <UseCase style={{ backgroundColor: colors.palette.black }}>
        <WinnerAnimation ref={ref} position={position}/>
        <Button onPress={() => ref.current.startWinnerAnimation(100, 5)}>Start</Button>
      </UseCase>
    </Story>
  )
}

storiesOf('Poker Story', module)
  .add('Test Winner Animation', () => (<WinnerAnimationStory/>))
