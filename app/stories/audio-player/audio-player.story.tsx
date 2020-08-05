import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../../storybook/views'
import { playSound, unloadSounds } from '../../utils/audio-player'
import { Button } from 'react-native-elements'

declare const module

storiesOf('Poker Story', module)
  .add('Audio Story', () => (
    <Story>
      <UseCase text="Audio Test">
        <Button title="Flop" onPress={() => playSound('flop')} containerStyle={{ margin: 10 }} />
        <Button title="Turn" onPress={() => playSound('turn')} containerStyle={{ margin: 10 }} />
        <Button title="River" onPress={() => playSound('river')} containerStyle={{ margin: 10 }} />
        <Button title="Win" onPress={() => playSound('win')} containerStyle={{ margin: 10 }} />
      </UseCase>
    </Story>
  ))
