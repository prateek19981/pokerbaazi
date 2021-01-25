import RNSound from 'react-native-sound'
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
  adapter: RNSound
  playing: boolean

  load(asset) {
    return new Promise((resolve, reject) => {
      this.adapter = new RNSound(asset, error => (error ? reject(error) : resolve(this.adapter)))
    })
  }

  async replay() {
    if (this.playing) {
      return null
    }
    try {
      this.playing = true
      await this.stop()
      await new Promise(resolve => (this.adapter as RNSound).play(resolve))
    } catch (error) {
      console.error(error)
    }
    this.playing = false
  }

  async stop() {
    try {
      return new Promise(resolve => (this.adapter as RNSound).stop(resolve))
    } catch (error) {
      console.error(error)
    }
    this.playing = false
  }
}

const assets: { [name: string]: Promise<void | Sound> | Sound } = {}

const loadSound = async (id: string, source?: string | number): Promise<void | Sound> => {
  if (!enableAudio) return null
  if (assets[id]) {
    return assets[id]
  }
  const sound: Sound = new Sound()
  assets[id] = sound.load(source)
    .then(() => {
      assets[id] = sound
    })
  return assets[id]
}

const unloadSounds = async () => {
  const ids = Object.keys(assets)
  ids.map(id => {
    if (assets[id]) {
      delete assets[id]
    } else {
      console.error('Audio was not found: ', id)
    }
  })
}

const loadSounds = async (pathSounds: { [sound: string]: string | number }) => {
  const keys = Object.keys(pathSounds)
  await Promise.all(keys.map(id => loadSound(id, pathSounds[id])))
}

export const playSound = async (id: string): Promise<Sound | void> => {
  try {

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
  await loadSounds(files)
}

export const AudioPlayer = {
  loadSound,
  unloadSounds,
  loadSounds,
  playSound,
}
