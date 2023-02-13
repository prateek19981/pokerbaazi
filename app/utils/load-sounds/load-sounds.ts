import RNSound from 'react-native-sound'
import { config } from '@config'

import resolveAssetSource from 'react-native/Libraries/Image/resolveAssetSource'
import { Sentry } from '../../services/sentry'
import { Logger } from '@baazi-games/rn-services-logger'

export const sounds = {
  check: { file: require('./sounds/player-action-check.mp3'), title: 'Check', icon: '', count: 1 },
  fold: { file: require('./sounds/player-action-fold.mp3'), title: 'Fold', icon: '', count: 1 },
  zoomFastFold: { file: require('./sounds/player-action-zoom-fast-fold.mp3'), title: 'Fast Fold', icon: '', count: 1 },
  zoomTableOpen: { file: require('./sounds/table-open-zoom.mp3'), title: 'Zoom Table Open', icon: '', count: 1 },
  betChips: { file: require('./sounds/player-action-bet.mp3'), title: 'Bet Chips', icon: '', count: 2 },
  chipCollection: { file: require('./sounds/chip-collection.mp3'), title: 'Chip Collection', icon: '', count: 1 },
  chipDistribution: { file: require('./sounds/chip-distribution.mp3'), title: 'Chip Distribution', icon: '', count: 1 },
  playerTurn: { file: require('./sounds/player-turn-act.mp3'), title: 'Player Turn', icon: '', count: 1 },
  timeEnding: { file: require('./sounds/player-turn-extra-time.mp3'), title: 'Time Ending', icon: '', count: 1 },
  cardsDeal: { file: require('./sounds/card-deal.mp3'), title: 'Deal Cards', icon: '', count: 1 },
  flipCard: { file: require('./sounds/card-deal-flip-card.mp3'), title: 'Flip Card', icon: '', count: 1 },
  flop: { file: require('./sounds/card-deal-community.mp3'), title: 'Flop', icon: '', count: 1 },
  turn: { file: require('./sounds/card-deal-community.mp3'), title: 'Turn', icon: '', count: 1 },
  river: { file: require('./sounds/card-deal-community.mp3'), title: 'River', icon: '', count: 1 },
  raiseBar: { file: require('./sounds/slider-scroll.mp3'), title: 'Raise Bar', icon: '', count: 5 },
  allinVoice: { file: require('./sounds/player-action-all-in-voice.mp3'), title: 'All In Voice', icon: '', count: 1 },
  foldVoice: { file: require('./sounds/player-action-fold-voice.mp3'), title: 'Fold Voice', icon: '', count: 1 },
  winnerAof: { file: require('./sounds/winner-aof.mp3'), title: 'Winner Aof', icon: '', count: 1 },
  buttonPressAof: { file: require('./sounds/aof-button-press.mp3'), title: 'AOF Button Press', icon: '', count: 1 },
  generic: { file: require('./sounds/generic.mp3'), title: 'Generic Default', icon: '', count: 1 },
  goat: { file: require('./sounds/slider-scroll.mp3'), title: 'GOAT', icon: '', count: 1 },
  specialThemeAnthem: { file: require('./sounds/slider-scroll.mp3'), title: 'GOAT', icon: 'image_nps_music_icon', count: 1 },

}

export type SoundType = keyof typeof sounds

class Sound {
  adapters: RNSound[] = []
  playing: boolean[] = []
  filepath: string
  title: string
  icon: string

  load(source, title, icon, count) {
    return new Promise((resolve, reject) => {
      // Fix CodePush
      const asset = resolveAssetSource(source)
      this.filepath = asset ? asset.uri.replace('file://', '') : source
      this.title = title
      this.icon = icon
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
        Sentry.log(`replay error found: ${error}`)
      }
      this.playing[indexOfFreeSoundAdapter] = false
    }
  }

  getTitle() {
    return this.title
  }

  getIcon() {
    return this.icon
  }

  play(onEnd, soundCategory = "") {
    if (soundCategory) {
      this.adapters[0].setCategory(soundCategory as any)
    }
    this.adapters[0].play(onEnd)
    return this.adapters[0]
  }

  async pause() {
    return new Promise((resolve: FunctionType) => this.adapters[0].pause(resolve))
  }

  async getProgress() {
    return new Promise((resolve: FunctionType) => this.adapters[0].getCurrentTime(resolve))
  }

  getTotalDuration() {
    return this.adapters[0].getDuration()
  }

  // -1 => Infinite loops
  //  0 => Play once
  // >0 => number of loops
  setNumberOfLoops(loops: number) {
    this.adapters[0].setNumberOfLoops(loops)
  }

  // Set time in seconds
  setCurrentTime(time: number) {
    this.adapters[0].setCurrentTime(time)
  }

  async stop(adapter? : RNSound) {
    try {
      if (adapter) {
        return new Promise((resolve: FunctionType) => adapter.stop(resolve))
      } else {
        return new Promise((resolve: FunctionType) => {
          let stoppedCount = 0
          this.adapters.forEach((adapter, index) => adapter.stop(() => {
            this.playing[index] = false
            stoppedCount++
            if (this.adapters.length === stoppedCount) resolve()
          }))
        })
      }
    } catch (error) {
      Sentry.log(`Stop audio error found: ${error}`)
    }
  }

  release(adapter?: RNSound) {
    try {
      if (adapter) {
        adapter.release()
      } else {
        this.adapters.forEach(adapter => adapter.release())
      }
    } catch (error) {
      Sentry.log(`Adapter release error found: ${error}`)
    }
    this.playing = []
    this.adapters = []
  }

  /**
   * for setting the volume of sound played
   * @param volume: { value lies between 0(min) to 1(max) }
   */
  setVolume(volume = 1) {
    this.adapters[0]?.setVolume(volume)
  }

}

const assets: { [name: string]: Promise<void | Sound> | Sound } = {}

const loadSound = async (id: SoundType, source?: string | number, title?: string, icon?: string, count = 1): Promise<void | Sound> => {
  if (!config.ENABLE_AUDIO) return null
  if (assets[id]) {
    return assets[id]
  }
  assets[id] = new Sound()
  await (assets[id] as Sound).load(source, title, icon, count)
  return assets[id]
}

export const initSounds = async () => {
  const keys = Object.keys(sounds)
  await Promise.all(keys.map((id: SoundType) => loadSound(id, sounds[id].file, sounds[id].title, sounds[id].icon, sounds[id].count)))

}

export const playSound = async (id: SoundType, force = false): Promise<Sound | void> => {
  try {

    if (assets[id]) {
      const sound = assets[id] as Sound
      sound.replay(force)
      return sound
    } else {
      Sentry.log(`Audio was not found error occurs :${{ id, error: 'Audio was not found' }}`)
    }
  } catch (err) {
    Sentry.log(`Play sound through error: ${id} - ${JSON.stringify(err)}`)
  }
}

export const playClickSound = async () => {
  // TODO - Avneet - Commenting below as sound synchronization with click is not very accurate
}

export const playSoundNew = (id: SoundType, force = false) => {
  if (config.ENABLE_AUDIO) {
    playSound(id, force)
  }
}

export const getAudioManager = (id: SoundType): Sound => {
  return assets[id] as Sound
}

export const releaseSounds = async () => {
  Object.keys(assets).forEach(id => {
    const sound = assets[id] as Sound
    if (sound) {
      sound.release()
      delete assets[id]
    } else {
      Logger.error('Audio was not found: ', id)
    }
  })
}

export const stopAudio = (id: SoundType) => {
  const sound = assets[id] as Sound
  sound.stop()
}

export const AudioPlayer = {
  initSounds,
  playSound,
  playClickSound,
  playSoundNew,
  getAudioManager,
  releaseSounds,
  stopAudio
}
