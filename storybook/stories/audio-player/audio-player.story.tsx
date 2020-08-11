import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../views'
import { AudioPlayer } from '../../../app/utils/audio-player'
import { Button } from 'react-native-elements'

declare const module

storiesOf('Poker Story', module)
  .add('Audio Player', () => (
    <Story>
      <UseCase text="Audio Test">
        <Button title="Flop" onPress={() => AudioPlayer.playSound('flop')} containerStyle={{ margin: 10 }} />
        <Button title="Turn" onPress={() => AudioPlayer.playSound('turn')} containerStyle={{ margin: 10 }} />
        <Button title="River" onPress={() => AudioPlayer.playSound('river')} containerStyle={{ margin: 10 }} />
        <Button title="Win" onPress={() => AudioPlayer.playSound('win')} containerStyle={{ margin: 10 }} />
      </UseCase>
    </Story>
  ))
