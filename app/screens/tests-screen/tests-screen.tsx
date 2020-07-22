import React, {FunctionComponent as Component, useEffect} from 'react'
import {StatusBar, Text, TouchableOpacity, View} from 'react-native'
// import {Audio} from 'expo-av'
import LottieView from 'lottie-react-native'
import getVersion from '../../utils/version'
import isStandalone from '../../utils/standalone'

import styles from './tests-screen.styles'

import Card from './assets/card.svg'
import Lottie from './assets/lottie.json'

const soundFlop = require('./../../assets/sounds/board-animation-flop.mp3')
const soundTurn = require('./../../assets/sounds/board-animation-turn.mp3')
const soundRiver = require('./../../assets/sounds/board-animation-river.mp3')
const soundWin = require('./../../assets/sounds/board-animation-win.mp3')


export const TestsScreen: Component = () => {

  const allSounds = {};

  const loadAudio = async (id, src) => {
    if (!allSounds[id])
      // allSounds[id] = await Audio.Sound.createAsync(src);
    return allSounds[id]
  }

  const playAudio = async (id) => {
    try {
      await allSounds[id].sound.replayAsync()
    } catch (error) {
      console.error(error)
    }
  }

  useEffect(() => {
    (async () => {
      await loadAudio('flop', soundFlop)
      await loadAudio('turn', soundTurn)
      await loadAudio('river', soundRiver)
      await loadAudio('win', soundWin)
    })();
  })

  return (
    <View style={styles.Container}>
      <StatusBar hidden={true}/>
      <Card/>
      <Text style={styles.Version}>{getVersion()}</Text>
      <LottieView style={styles.Lottie} source={Lottie} autoPlay loop/>
      <TouchableOpacity onPress={() => playAudio('flop')}><Text>Flop</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => playAudio('turn')}><Text>Turn</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => playAudio('river')}><Text>River</Text></TouchableOpacity>
      <TouchableOpacity onPress={() => playAudio('win')}><Text>Win</Text></TouchableOpacity>

      <Text>Is standalone: {isStandalone() ? 'yes' : 'no'}</Text>
    </View>
  )
}
