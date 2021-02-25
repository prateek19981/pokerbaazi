import RNSound from 'react-native-sound'
import { config } from '@config'

import resolveAssetSource from 'react-native/Libraries/Image/resolveAssetSource'
const files = {
  check: require('../screens/poker-table-view/assets/sounds/player-action-check.mp3'),
  fold: require('../screens/poker-table-view/assets/sounds/player-action-fold.mp3'),
  betChips: require('../screens/poker-table-view/assets/sounds/player-action-bet.mp3'),
  chipCollection: require('../screens/poker-table-view/assets/sounds/chip-collection.mp3'),
  chipDistribution: require('../screens/poker-table-view/assets/sounds/chip-distribution.mp3'),
  playerTurn: require('../screens/poker-table-view/assets/sounds/player-turn-act.mp3'),
  timeEnding: require('../screens/poker-table-view/assets/sounds/player-turn-extra-time.mp3'),
  cardsDeal: require('../screens/poker-table-view/assets/sounds/card-deal.mp3'),
  flipCard: require('../screens/poker-table-view/assets/sounds/card-deal-flip-card.mp3'),
  flop: require('../screens/poker-table-view/assets/sounds/card-deal-community.mp3'),
  turn: require('../screens/poker-table-view/assets/sounds/card-deal-community.mp3'),
  river: require('../screens/poker-table-view/assets/sounds/card-deal-community.mp3'),
  raiseBar: require('../screens/poker-table-view/assets/sounds/slider-scroll.mp3'),
}

class Sound {
  adapter: RNSound
  playing: boolean
  filepath: string

  load(source) {
    return new Promise((resolve, reject) => {
      // Fix CodePush
      const asset = resolveAssetSource(source)
      this.filepath = asset ? asset.uri.replace('file://', '') : source

      this.adapter = new RNSound(this.filepath, null, error => (error ? reject(error) : resolve(this.adapter)))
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

  async forcePlay() {
    const adapter = new RNSound(this.filepath, null, error => !error && adapter.play(() => adapter.release()))
  }

  async stop() {
    try {
      return new Promise(resolve => (this.adapter as RNSound).stop(resolve))
    } catch (error) {
      console.error(error)
    }
    this.playing = false
  }

  async release() {
    try {
      return new Promise(resolve => (this.adapter as RNSound).release())
    } catch (error) {
      console.error(error)
    }
    this.playing = false
    this.adapter = null
  }
}

const assets: { [name: string]: Promise<void | Sound> | Sound } = {}

const loadSound = async (id: string, source?: string | number): Promise<void | Sound> => {
  if (!config.ENABLE_AUDIO) return null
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

export const playSound = async (id: string, force: boolean): Promise<Sound | void> => {
  try {

    if (assets[id]) {
      const sound = assets[id] as Sound
      if (sound.playing && force) {
        sound.forcePlay()
      } else {
        sound.replay()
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
  await loadSounds(files)
}

export const AudioPlayer = {
  loadSound,
  unloadSounds,
  loadSounds,
  playSound,
}
