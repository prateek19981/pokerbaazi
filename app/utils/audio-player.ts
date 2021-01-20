import { Audio } from 'expo-av'
import { Asset } from 'expo-asset'
import RNSound from 'react-native-sound'
import { Device } from './device'
import { enableAudio } from '../screens/poker-table-view/poker-table-view.config'

const files = {
  flop: require('../screens/poker-table-view/assets/sounds/sound-flop.mp3'),
  turn: require('../screens/poker-table-view/assets/sounds/sound-turn.mp3'),
  river: require('../screens/poker-table-view/assets/sounds/sound-river.mp3'),
  win: require('../screens/poker-table-view/assets/sounds/sound-win.mp3'),
  check: require('../screens/poker-table-view/assets/sounds/sound-check.mp3'),
  call: require('../screens/poker-table-view/assets/sounds/sound-call.wav'),
  raise: require('../screens/poker-table-view/assets/sounds/sound-raise.wav'),
  fold: require('../screens/poker-table-view/assets/sounds/sound-fold.mp3'),
  betChips: require('../screens/poker-table-view/assets/sounds/sound-chip-bet.wav'),
  collectionChips: require('../screens/poker-table-view/assets/sounds/sound-chip-collection.mp3'),
  playerTurn: require('../screens/poker-table-view/assets/sounds/sound-player-turn.mp3'),
  timeEnding: require('../screens/poker-table-view/assets/sounds/sound-time-ending.mp3'),
  winnerChip: require('../screens/poker-table-view/assets/sounds/sound-winner-chip.mp3'),
  cardsDeal: require('../screens/poker-table-view/assets/sounds/sound-cards-deal.wav'),
  raiseBar: require('../screens/poker-table-view/assets/sounds/sound-raise-bar.mp3'),
}

class Sound {
  adapter: Audio.Sound | RNSound
  playing: boolean

  load(asset) {
    if (Device.isExpo) {
      this.adapter = new Audio.Sound()
      return this.adapter.loadAsync(asset as Asset, { shouldPlay: false })
    } else {
      return new Promise((resolve, reject) => {
        this.adapter = new RNSound(asset, error => (error ? reject(error) : resolve(this.adapter)))
      })
    }
  }

  async replay() {
    if (this.playing) {
      return null
    }
    try {
      this.playing = true
      if (Device.isExpo) {
        await (this.adapter as Audio.Sound).setPositionAsync(0)
        await (this.adapter as Audio.Sound).playAsync()
      } else {
        await this.stop()
        await new Promise(resolve => (this.adapter as RNSound).play(resolve))
      }
    } catch (error) {
      console.error(error)
    }
    this.playing = false
  }

  async stop() {
    try {
      if (Device.isExpo) {
        await (this.adapter as Audio.Sound).stopAsync()
      } else {
        return new Promise(resolve => (this.adapter as RNSound).stop(resolve))
      }
    } catch (error) {
      console.error(error)
    }
    this.playing = false
  }
}

const assets: { [name: string]: Promise<void | Sound> | Sound } = {}
const sounds: Audio.Sound[] = []

const prepareSound = async () => {
  if (Device.isExpo) {
    await Audio.setIsEnabledAsync(true)
    await Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      allowsRecordingIOS: false,
      interruptionModeIOS: Audio.INTERRUPTION_MODE_IOS_DO_NOT_MIX,
      shouldDuckAndroid: false,
      interruptionModeAndroid: Audio.INTERRUPTION_MODE_ANDROID_DO_NOT_MIX,
    })
  }
}

const loadSound = async (id: string, source?: string | number): Promise<void | Sound> => {
  if (Device.isAndroid && Device.isExpo && !enableAudio) return null
  if (assets[id]) {
    return assets[id]
  }
  const sound: Sound = new Sound()
  const asset = Asset.fromModule(source)
  assets[id] = asset
    .downloadAsync()
    .then(() => sound.load(asset as Asset))
    .then(() => {
      assets[id] = sound
      return sound
    })
    .catch((err) => {
      console.error('Error loading sound: ', err)
      delete assets[id]
    })
  return assets[id]
}

const unloadSounds = async () => {
  if (Device.isAndroid && Device.isExpo) return null
  const ids = Object.keys(assets)
  await Promise.all(sounds.map(sound => sound.unloadAsync()))
  ids.map(id => {
    if (assets[id]) {
      delete assets[id]
    } else {
      console.error('Audio was not found: ', id)
    }
  })
}

const loadSounds = async (pathSounds: { [sound: string]: string | number }) => {
  if (Device.isAndroid && Device.isExpo) return null
  const keys = Object.keys(pathSounds)
  await Promise.all(keys.map(id => loadSound(id, pathSounds[id])))
}

export const playSound = async (id: string): Promise<Audio.Sound | Sound | void> => {
  if (Device.isAndroid && Device.isExpo) return null
  try {

    if (assets[id]) {
      const sound = assets[id] as Sound
      sound.replay()
      return sound
    } else if (files[id] && Device.isExpo) {
      const adapter = new Audio.Sound()
      adapter.loadAsync(files[id], { shouldPlay: true })
      return adapter
    } else {
      console.error('Audio was not found: ', id)
    }
  } catch (err) {
    console.error(err)
  }
}

export const initSounds = async () => {
  if (Device.isAndroid && Device.isExpo) return null
  await loadSounds(files)
}

export const AudioPlayer = {
  loadSound,
  unloadSounds,
  loadSounds,
  playSound,
  prepareSound,
}
