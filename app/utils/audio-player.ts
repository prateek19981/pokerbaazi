import RNSound from 'react-native-sound'
import { config } from '@config'
import Device from './device'

import resolveAssetSource from 'react-native/Libraries/Image/resolveAssetSource'
import { Sentry } from '../services/sentry'

const sounds = {
  check: { file: require('../screens/poker-table-view/assets/sounds/player-action-check.mp3'), count: 1 },
  fold: { file: require('../screens/poker-table-view/assets/sounds/player-action-fold.mp3'), count: 1 },
  betChips: { file: require('../screens/poker-table-view/assets/sounds/player-action-bet.mp3'), count: 1 },
  chipCollection: { file: require('../screens/poker-table-view/assets/sounds/chip-collection.mp3'), count: 1 },
  chipDistribution: { file: require('../screens/poker-table-view/assets/sounds/chip-distribution.mp3'), count: 1 },
  playerTurn: { file: require('../screens/poker-table-view/assets/sounds/player-turn-act.mp3'), count: 1 },
  timeEnding: { file: require('../screens/poker-table-view/assets/sounds/player-turn-extra-time.mp3'), count: 1 },
  cardsDeal: { file: require('../screens/poker-table-view/assets/sounds/card-deal.mp3'), count: 1 },
  flipCard: { file: require('../screens/poker-table-view/assets/sounds/card-deal-flip-card.mp3'), count: 1 },
  flop: { file: require('../screens/poker-table-view/assets/sounds/card-deal-community.mp3'), count: 1 },
  turn: { file: require('../screens/poker-table-view/assets/sounds/card-deal-community.mp3'), count: 1 },
  river: { file: require('../screens/poker-table-view/assets/sounds/card-deal-community.mp3'), count: 1 },
  raiseBar: { file: require('../screens/poker-table-view/assets/sounds/slider-scroll.mp3'), count: 5 },
}

class Sound {
  adapters: RNSound[] = []
  playing: boolean[] = []
  filepath: string

  load(source, count) {
    return new Promise((resolve, reject) => {
      // Fix CodePush
      const asset = resolveAssetSource(source)
      this.filepath = asset ? asset.uri.replace('file://', '') : source
      let soundsLoadedCount = 0
      for (let i = 0; i < count; i++) {
        this.playing[i] = false
        this.adapters.push(new RNSound(this.filepath, null,
          error => {
            if (error) reject(error)
            else {
              soundsLoadedCount++
              (soundsLoadedCount === count) && resolve(this.adapters)
            }
          }
        ))
      }
    })
  }

  async replay(force = false) {
    if (this.playing[0] && !force) {
      return null
    }
    const indexOfFreeSoundAdapter = this.playing.indexOf(false)
    if (indexOfFreeSoundAdapter >= 0) {
      const freeSoundAdapter = this.adapters[indexOfFreeSoundAdapter]
      this.playing[indexOfFreeSoundAdapter] = true
      try {
        await this.stop(freeSoundAdapter)
        await new Promise(resolve => freeSoundAdapter.play(resolve))
      } catch (error) {
        Sentry.log(`replay error found: ${JSON.stringify({ error })}`)
        console.error(error)
      }
      this.playing[indexOfFreeSoundAdapter] = false
    }
  }

  async stop(adapter? : RNSound) {
    try {
      if (adapter) {
        return new Promise(resolve => adapter.stop(resolve))
      } else {
        return new Promise((resolve, reject) => {
          let stoppedCount = 0
          this.adapters.forEach((adapter, index) => adapter.stop(() => {
            this.playing[index] = false
            stoppedCount++
            if (this.adapters.length === stoppedCount) resolve()
          }))
        })
      }
    } catch (error) {
      Sentry.log(`Stop audio error found: ${JSON.stringify({ error })}`)
      console.error(error)
    }
  }

  release(adapter: RNSound) {
    try {
      if (adapter) {
        adapter.release()
      } else {
        this.adapters.forEach(adapter => adapter.release())
      }
    } catch (error) {
      Sentry.log(`Adapter release error found: ${JSON.stringify({ error })}`)
      console.error(error)
    }
    this.playing = []
    this.adapters = []
  }
}

const assets: { [name: string]: Promise<void | Sound> | Sound } = {}

const loadSound = async (id: string, source?: string | number, count = 1): Promise<void | Sound> => {
  if (!config.ENABLE_AUDIO) return null
  if (assets[id]) {
    return assets[id]
  }
  const sound: Sound = new Sound()
  assets[id] = sound.load(source, count)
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

const loadSounds = async (sounds) => {
  const keys = Object.keys(sounds)
  await Promise.all(keys.map(id => loadSound(id, sounds[id].file, sounds[id].count)))
}

export const playSound = async (id: string, force = false): Promise<Sound | void> => {
  try {

    if (assets[id]) {
      const sound = assets[id] as Sound
      sound.replay(force)
      return sound
    } else {
      Sentry.log(`Audio was not found error occurs :${JSON.stringify({ id, error: 'Audio was not found' })}`)
      console.error('Audio was not found: ', id)
    }
  } catch (err) {
    Sentry.log(`Play sound through error: ${JSON.stringify({ id, err })}`)
    console.error(err)
  }
}

export const initSounds = async () => {
  await loadSounds(sounds)
}

export const AudioPlayer = {
  loadSound,
  unloadSounds,
  loadSounds,
  playSound,
}
