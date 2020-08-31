import { Audio } from 'expo-av'
import { Asset } from 'expo-asset'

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

const playSound = async (id: string): Promise<Audio.Sound | void> => {
  try {
    if (assets[id]) {
      const sound: Audio.Sound = new Audio.Sound()
      await sound.loadAsync(assets[id] as Asset, { shouldPlay: true })
      sounds.push(sound)
      return sound
    } else {
      console.error('Audio was not found: ', id)
    }
  } catch (err) {
    console.error(err)
  }
}

export const initSounds = async () => {
  await loadSounds({
    flop: require('../screens/table-main/components/game-table/assets/sound-flop.mp3'),
    turn: require('../screens/table-main/components/game-table/assets/sound-turn.mp3'),
    river: require('../screens/table-main/components/game-table/assets/sound-river.mp3'),
    win: require('../screens/table-main/components/game-table/assets/sound-win.mp3'),
  })
}

export const AudioPlayer = {
  loadSound,
  unloadSounds,
  loadSounds,
  playSound,
}
