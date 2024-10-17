import { Audio } from 'expo-av'
const playerInstance = new Audio.Sound()

const loadedSounds = {}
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
    playerInstance.stopAsync()
  },

  setProgressListener: (progressListener) => {
    playerInstance.setOnPlaybackStatusUpdate(progressListener)
  },

  removeProgressListener: () => {
    playerInstance.setOnPlaybackStatusUpdate(null)
  },

  // To Play Local Files (JS Bundle)
  loadLocalAudio: async (audioURL, isLooping: boolean) => {
    const { sound } = await Audio.Sound.createAsync(audioURL, { isLooping })
    return sound
  }
}

export const ExpoAudioPlayer = AudioPlayer
