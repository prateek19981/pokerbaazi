import { Audio } from 'expo-av'
import { Asset } from 'expo-asset'
import Sound from 'react-native-sound'
import config from "@config"

const assets: { [name: string]: Promise<void> | Asset } = {}
const sounds: Audio.Sound[] = []

const loadSound = async (id: string, source?: string | number): Promise<void | Asset> => {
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
  const keys = Object.keys(sounds)
  await Promise.all(keys.map(id => loadSound(id, sounds[id])))
}

const playSound = async (id: string): Promise<Audio.Sound | Sound | void> => {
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
            console.log('[Sound] failed to load the sound', error);
            return;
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
  await loadSounds({
    flop: require('../screens/poker-table-view/assets/sound-flop.mp3'),
    turn: require('../screens/poker-table-view/assets/sound-turn.mp3'),
    river: require('../screens/poker-table-view/assets/sound-river.mp3'),
    win: require('../screens/poker-table-view/assets/sound-win.mp3'),
    check: require('../screens/poker-table-view/assets/sound-check.mp3'),
    betChips: require('../screens/poker-table-view/assets/sound-chip-bet.mp3'),
    collectionChips: require('../screens/poker-table-view/assets/sound-chip-collection.mp3'),
    fold: require('../screens/poker-table-view/assets/sound-fold.mp3'),
    playerTurn: require('../screens/poker-table-view/assets/sound-player-turn.mp3'),
    timeEnding: require('../screens/poker-table-view/assets/sound-time-ending.mp3'),
    winnerChip: require('../screens/poker-table-view/assets/sound-winner-chip.mp3'),
  })
}

export const AudioPlayer = {
  loadSound,
  unloadSounds,
  loadSounds,
  playSound,
}
