import * as React from 'react'
import { storiesOf } from '@storybook/react-native'
import { Story, UseCase } from '../../storybook/views'
import { Audio } from 'expo-av'
import { Button } from 'react-native-elements'

const soundFlop = require('../screens/tests-screen/assets/sound-flop.mp3')
const soundTurn = require('../screens/tests-screen/assets/sound-flop.mp3')
const soundRiver = require('../screens/tests-screen/assets/sound-flop.mp3')
const soundWin = require('../screens/tests-screen/assets/sound-flop.mp3')

declare const module
const allSounds = {}

const loadAudio = async (id, src) => {
  if (!allSounds[id]) {
    allSounds[id] = await Audio.Sound.createAsync(src)
  }
}

const playAudio = async id => {
  try {
    await allSounds[id].sound.replayAsync()
    console.log('Playing', id)
  } catch (error) {
    console.error(error)
  }
}

loadAudio('flop', soundFlop).catch(error => console.log(error))
loadAudio('turn', soundTurn).catch(error => console.log(error))
loadAudio('river', soundRiver).catch(error => console.log(error))
loadAudio('win', soundWin).catch(error => console.log(error))

storiesOf('Poker Story', module)
  // .addDecorator(fn => <StoryScreen>{fn()}</StoryScreen>)
  .add('Audio Story', () => (
    <Story>
      <UseCase text="Audio Test">
        <Button title="Flop" onPress={() => playAudio('flop')} containerStyle={{ margin: 10 }} />
        <Button title="Turn" onPress={() => playAudio('turn')} containerStyle={{ margin: 10 }} />
        <Button title="River" onPress={() => playAudio('river')} containerStyle={{ margin: 10 }} />
        <Button title="Win" onPress={() => playAudio('win')} containerStyle={{ margin: 10 }} />
      </UseCase>
    </Story>
  ))
