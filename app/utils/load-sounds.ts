import RNSound from 'react-native-sound'
import { Device } from '@baazi-games/rn-utils-device'

import { config } from '@config'
import { Logger } from '@services'

if (Device.isIOS) {
  RNSound.setCategory('Ambient', true)
}

export const sounds = {
  check: { file: 'player_action_check.mp3', title: 'Check', icon: '', count: 1 },
  fold: { file: 'player_action_fold.mp3', title: 'Fold', icon: '', count: 1 },
  zoomFastFold: { file: 'player_action_zoom_fast_fold.mp3', title: 'Fast Fold', icon: '', count: 1 },
  zoomTableOpen: { file: 'table_open_zoom.mp3', title: 'Zoom Table Open', icon: '', count: 1 },
  betChips: { file: Device.isIOS ? 'player_action_bet.mp3' : 'player_action_bet_wav.wav', title: 'Bet Chips', icon: '', count: 3 },
  chipCollection: { file: 'chip_collection.mp3', title: 'Chip Collection', icon: '', count: 1 },
  chipDistribution: { file: 'chip_distribution_v2.mp3', title: 'Chip Distribution', icon: '', count: 1 },
  chipDistributionOpponent: { file: 'chip_distribution_opponent_v2.mp3', title: 'Winner Opponent', icon: '', count: 1 },
  playerTurn: { file: 'player_turn_act.mp3', title: 'Player Turn', icon: '', count: 1 },
  timeEnding: { file: 'player_turn_extra_time.mp3', title: 'Time Ending', icon: '', count: 1 },
  cardsDeal: { file: 'card_deal.mp3', title: 'Deal Cards', icon: '', count: 1 },
  flipCard: { file: 'card_deal_flip_card.mp3', title: 'Flip Card', icon: '', count: 1 },
  communityCards: { file: 'card_deal_community.mp3', title: 'Flop', icon: '', count: 1 },
  raiseBar: { file: 'slider_scroll.mp3', title: 'Raise Bar', icon: '', count: 5 },
  allinVoice: { file: 'player_action_all_in_voice.mp3', title: 'All In Voice', icon: '', count: 1 },
  foldVoice: { file: 'player_action_fold_voice.mp3', title: 'Fold Voice', icon: '', count: 1 },
  winnerAof: { file: 'winner_aof.mp3', title: 'Winner Aof', icon: '', count: 1 },
  bigWinnerPopup: { file: 'big_winner.mp3', title: 'Big Winner', icon: '', count: 1 },
  generic: { file: 'generic.mp3', title: 'Generic Default', icon: '', count: 1 },
  tourneyTheme: { file: 'tourney_theme.mp3', title: 'Tourney Theme', icon: '', count: 1 },
  ofcSend: { file: 'ofc_send.mp3', title: 'OFC Send', icon: '', count: 1 },
  ofcSort: { file: 'ofc_sort.mp3', title: 'OFC Send', icon: '', count: 1 },
  ofcFantasy: { file: 'ofc_fantasy.mp3', title: 'OFC Send', icon: '', count: 1 },
  ofcDeal: { file: 'ofc_deal.mp3', title: 'OFC Send', icon: '', count: 1 },
  ofcFoulHand: { file: 'ofc_foul_hand.mp3', title: 'OFC Foul Hand', icon: '', count: 1 },
  shahid1: { file: 'shahid1.mp3', title: 'Shahid Theme 2024', icon: '', count: 1 },
  shuffledUpDeal: { file: 'tourney_shuffled_up_deal.mp3', title: 'Tourney shuffled up and deals', icon: '', count: 1 }, // change case
  splashNormalLottie: { file: 'splash_sound_normal_lottie.mp3', title: 'Splash L', icon: '', count: 1 },
  splashMegaLottie: { file: 'splash_sound_mega_lottie.mp3', title: 'Mega Splash L', icon: '', count: 1 },
  splashNormalWinner: { file: 'splash_sound_normal_winner.mp3', title: 'Splash W', icon: '', count: 1 },
  splashMegaWinner: { file: 'splash_sound_mega_winner.mp3', title: 'Mega Splash W', icon: '', count: 1 },
  bombPot: { file: 'bomb_pot.mp3', title: 'Bomb Pot', icon: '', count: 1 },
  dropOnWood: { file: 'trophy_dropped_on_wooden_cabinet.mp3', title: 'Trophy Dropped On Wooden Cabinet', icon: '', count: 1 },
  dropOnMetal: { file: 'drop_on_metal.mp3', title: 'Drop On Metal', icon: '', count: 1 },
  trophyPick: { file: 'trophy_picked.mp3', title: 'Trophy Picked', icon: '', count: 1 },
  npcGlorification: { file: 'npc_glorify.mp3', title: 'NPC Glorification', icon: '', count: 1 },
  pokerTv: { file: 'poker_tv.mp3', title: 'Poker Tv', icon: '', count: 1 },
  aicSelfPowerUp: { file: 'aic_self_power_up_sound.mp3', title: 'AIC Self Power-Up', icon: '', count: 1 },
  aicOpponentPowerUp: { file: 'aic_opponent_power_up_sound.mp3', title: 'AIC Opponent Power-Up', icon: '', count: 1 },
  showdown: { file: 'showdown.mp3', title: 'Showdown', icon: '', count: 1 },
  drawingDead: { file: 'drawing_dead.mp3', title: 'Drawing Dead', icon: '', count: 1 },
  delightWinning: { file: 'delight_winning.mp3', title: 'Drawing Dead', icon: '', count: 1 }
}

export type SoundType = keyof typeof sounds

class Sound {
  adapters: RNSound[] = []
  playing: boolean[] = []
  filepath: string | number
  title: string
  icon: string

  load(source: string | number, title: string, icon: string, count: number) {
    return new Promise((resolve, reject) => {
      this.filepath = source
      this.title = title
      this.icon = icon
      let soundsLoadedCount = 0
      for (let i = 0; i < count; i++) {
        this.playing[i] = false
        this.adapters.push(new RNSound(this.filepath, RNSound.MAIN_BUNDLE,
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
        Logger.error(`replay error found: ${error}`, error)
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

  play(onEnd: FunctionType, soundCategory = 'Playback') {
    if (soundCategory) {
      this.adapters[0].setCategory(soundCategory as any)
    }
    this.adapters[0].play(onEnd)
    return this.adapters[0]
  }

  pause() {
    return new Promise((resolve: FunctionType) => this.adapters[0].pause(resolve))
  }

  getProgress() {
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

  stop(adapter?: RNSound) {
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
      Logger.error(`Stop audio error found: ${error}`, error)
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
      Logger.error(`Adapter release error found: ${error}`, error)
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
  try {
    if (!config.ENABLE_AUDIO) return null
    if (assets[id]) {
      return assets[id]
    }
    assets[id] = new Sound()
    await (assets[id] as Sound).load(source, title, icon, count)
    return assets[id]
  } catch (err) {
    Logger.error(`Error in loading sounds: id-${id} source- ${source} - ${JSON.stringify(err)}`, err)
  }
}

export const initSounds = async () => {
  const keys = Object.keys(sounds)
  await Promise.all(keys.map((id: SoundType) => loadSound(id, sounds[id].file, sounds[id].title, sounds[id].icon, sounds[id].count)))
}

export const playSound = (id: SoundType, force = false): Sound | void => {
  try {
    if (assets[id]) {
      const sound = assets[id] as Sound
      sound.replay(force)
      return sound
    } else {
      Logger.log(`Audio was not found error occurs :${{ id, error: 'Audio was not found' }}`)
    }
  } catch (err) {
    Logger.error(`Play sound through error: ${id} - ${JSON.stringify(err)}`, err)
  }
}

export const playClickSound = async () => {
  // Avneet - Commenting below as sound synchronization with click is not very accurate
}

export const playSoundNew = (id: SoundType, force = false) => {
  if (config.ENABLE_AUDIO) {
    playSound(id, force)
  }
}

export const getAudioManager = (id: SoundType): Sound => assets[id] as Sound

export const releaseSounds = (): void => {
  Object.keys(assets).forEach(id => {
    const sound = assets[id] as Sound
    if (sound) {
      sound.release()
      delete assets[id]
    } else {
      Logger.log(`LoadSounds::releaseSounds, Audio was not found, id: ${id} `)
    }
  })
}

export const stopAudio = (id: SoundType) => {
  const sound = assets[id] as Sound
  sound?.stop()
}

export const stopAllAudio = () => {
  Object.keys(sounds).forEach((soundType: string) => {
    stopAudio(soundType as SoundType)
  })
}

export const AudioPlayer = {
  initSounds,
  playSound,
  playClickSound,
  playSoundNew,
  getAudioManager,
  releaseSounds,
  stopAudio,
  stopAllAudio
}
