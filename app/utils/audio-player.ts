import { Audio } from 'expo-av'
import { Asset } from 'expo-asset'
import RNSound from 'react-native-sound'
import { config } from '@config'
import { Device } from './device'

class Sound {
  adapter: Audio.Sound | RNSound
  playing: boolean

  load(asset) {
    if (config.IS_DEV) {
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
      if (config.IS_DEV) {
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
      if (config.IS_DEV) {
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
  if (config.IS_DEV) {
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
  if (Device.isAndroid && config.IS_DEV) return null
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
    .catch(() => {
      delete assets[id]
    })
  return assets[id]
}

const unloadSounds = async () => {
  if (Device.isAndroid && config.IS_DEV) return null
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

const loadSounds = async (sounds: { [sound: string]: string | number }) => {
  if (Device.isAndroid && config.IS_DEV) return null
  const keys = Object.keys(sounds)
  await Promise.all(keys.map(id => loadSound(id, sounds[id])))
}

const playSound = async (id: string): Promise<Audio.Sound | Sound | void> => {
  if (Device.isAndroid && config.IS_DEV) return null
  try {
    // console.log('DEBUG: ', Object.keys(assets).join(', '), id)
    if (assets[id]) {
      const sound = assets[id] as Sound
      sound.replay()
      return sound
    } else {
      console.error('Audio was not found: ', id)
    }
  } catch (err) {
    console.error(err)
  }
}

export const initSounds = async () => {
  if (Device.isAndroid && config.IS_DEV) return null
  // console.log('START LOADING SOUNDS ')
  await loadSounds({
    flop: require('../screens/poker-table-view/assets/sound-flop.mp3'),
    turn: require('../screens/poker-table-view/assets/sound-turn.mp3'),
    river: require('../screens/poker-table-view/assets/sound-river.mp3'),
    win: require('../screens/poker-table-view/assets/sound-win.mp3'),
    check: require('../screens/poker-table-view/assets/sound-check.mp3'),
    call: require('../screens/poker-table-view/assets/sound-call.wav'),
    raise: require('../screens/poker-table-view/assets/sound-raise.wav'),
    fold: require('../screens/poker-table-view/assets/sound-fold.mp3'),
    betChips: require('../screens/poker-table-view/assets/sound-chip-bet.wav'),
    collectionChips: require('../screens/poker-table-view/assets/sound-chip-collection.mp3'),
    playerTurn: require('../screens/poker-table-view/assets/sound-player-turn.mp3'),
    timeEnding: require('../screens/poker-table-view/assets/sound-time-ending.mp3'),
    winnerChip: require('../screens/poker-table-view/assets/sound-winner-chip.mp3'),
    cardsDeal: require('../screens/poker-table-view/assets/sound-cards-deal.wav'),
    raiseBar: require('../screens/poker-table-view/assets/sound-raise-bar.mp3'),
  })
  // console.log('FINISHED LOADING SOUNDS')
}

export const AudioPlayer = {
  loadSound,
  unloadSounds,
  loadSounds,
  playSound,
  prepareSound,
}
