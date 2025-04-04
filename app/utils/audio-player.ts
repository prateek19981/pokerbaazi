import { Logger } from '@services'
import { Audio } from 'expo-av'
const playerInstance = new Audio.Sound()

const loadedSounds = {}
const localSounds: Audio.Sound[] = []

const AudioPlayer = {

  playerInstance,

  load: async (audioUrl: string, isLooping = false, autoPlay = false) => {
    if (!loadedSounds[audioUrl]) {
      loadedSounds[audioUrl] = await playerInstance.loadAsync({ uri: audioUrl }, { shouldPlay: autoPlay, isLooping })
    }
    return loadedSounds[audioUrl]
  },

  play: () => {
    playerInstance.playAsync()
  },

  pause: () => {
    playerInstance.pauseAsync()
  },

  stop: () => {
    try {
      playerInstance.stopAsync()
    } catch (e) {
      Logger.log('Error in Stopping audio: ', e)
    }
  },

  stopAllLocalSounds: async () => {
    try {
      for (const sound of localSounds) {
        await sound.stopAsync()
        await sound.unloadAsync()
      }
      localSounds.length = 0 // to remove all existing locally loaded audios
    } catch (e) {
      Logger.log('Error in Stopping audio: ', e)
    }
  },

  setProgressListener: (progressListener) => {
    playerInstance.setOnPlaybackStatusUpdate(progressListener)
  },

  removeProgressListener: () => {
    playerInstance.setOnPlaybackStatusUpdate(null)
  },

  // To Play Local Files (JS Bundle)
  loadLocalAudio: async (audioURL, isLooping = false) => {
    const { sound } = await Audio.Sound.createAsync(audioURL, { isLooping })
    localSounds.push(sound)
    return sound
  }
}

export const ExpoAudioPlayer = AudioPlayer
