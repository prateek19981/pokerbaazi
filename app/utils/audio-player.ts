import { Audio } from 'expo-av'
import { Asset } from 'expo-asset'
import Sound from 'react-native-sound'
import config from '@config'
import { Device } from './device'

const assets: { [name: string]: Promise<void> | Asset } = {}
const sounds: Audio.Sound[] = []

const loadSound = async (id: string, source?: string | number): Promise<void | Asset> => {
  if (Device.isAndroid && config.IS_DEV)
    return null
  if (assets[id]) {
    return assets[id]
  }
  const asset = Asset.fromModule(source)
  assets[id] = asset.downloadAsync().then(() => {
    assets[id] = asset
  }).catch(() => {
    delete assets[id]
  })
  return assets[id]
}

const unloadSounds = async () => {
  if (Device.isAndroid && config.IS_DEV)
    return null
  const ids = Object.keys(assets)
  await Promise.all(
    sounds.map((sound) => sound.unloadAsync())
  )
  ids.map(id => {
    if (assets[id]) {
      delete assets[id]
    } else {
      console.error('Audio was not found: ', id)
    }
  })
}

const loadSounds = async (sounds: { [sound: string]: string | number }) => {
  if (Device.isAndroid && config.IS_DEV)
    return null
  const keys = Object.keys(sounds)
  await Promise.all(keys.map(id => loadSound(id, sounds[id])))
}

const playSound = async (id: string): Promise<Audio.Sound | Sound | void> => {
  if (Device.isAndroid && config.IS_DEV)
    return null
  try {
    if (assets[id]) {
      if (config.IS_DEV) {
        const sound: Audio.Sound = new Audio.Sound()
        await sound.loadAsync(assets[id] as Asset, { shouldPlay: true })
        sounds.push(sound)
        return sound
      } else {
        const sound = new Sound(assets[id], (error) => {
          if (error) {
            console.error(`Failed to load sound: ${id}`, error)
            return
          }
          sound.play()
        })
        return sound
      }

    } else {
      console.error('Audio was not found: ', id)
    }
  } catch (err) {
    console.error(err)
  }
}

export const initSounds = async () => {
  if (Device.isAndroid && config.IS_DEV)
    return null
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
}

export const AudioPlayer = {
  loadSound,
  unloadSounds,
  loadSounds,
  playSound,
}
