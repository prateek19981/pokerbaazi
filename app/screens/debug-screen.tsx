import React, { FunctionComponent as Component, useEffect } from 'react'
import {StatusBar, StyleSheet, Text, View, TouchableOpacity, TextStyle, ViewStyle} from 'react-native'
import { Audio } from 'expo-av'
import LottieView from 'lottie-react-native'
import getVersion from '../utils/version'
import { color } from '../theme'

import Card from './../../assets/card.svg'
import Lottie from './../../assets/lottie.json'

const soundFlop = require('./../../assets/sounds/board-animation-flop.mp3')
const soundTurn = require('./../../assets/sounds/board-animation-turn.mp3')
const soundRiver = require('./../../assets/sounds/board-animation-river.mp3')
const soundWin = require('./../../assets/sounds/board-animation-win.mp3')

const styles = StyleSheet.create({
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'FiraSans-Regular',
    backgroundColor: color.palette.white,
  } as ViewStyle,
  Version: {
    marginTop: 24,
  } as TextStyle,
  Lottie: {
    width: 200,
    height: 200
  } as ViewStyle,
  Button: {
    width: 80,
  } as ViewStyle,
})

export const DebugScreen: Component = function DebugScreen() {

  const allSounds = {};

  const loadAudio = async (id, src) => {
    if (!allSounds[id])
      allSounds[id] = await Audio.Sound.createAsync(src);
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
    <>
      <StatusBar hidden={true}/>
      <View style={styles.Container}>
        <Card />
        <Text style={styles.Version}>{getVersion()}</Text>
        <LottieView style={styles.Lottie} source={Lottie} autoPlay loop />
        <TouchableOpacity onPress={() => playAudio('flop')}><Text>Flop</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => playAudio('turn')}><Text>Turn</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => playAudio('river')}><Text>River</Text></TouchableOpacity>
        <TouchableOpacity onPress={() => playAudio('win')}><Text>Win</Text></TouchableOpacity>

      </View>
    </>
  )
}
