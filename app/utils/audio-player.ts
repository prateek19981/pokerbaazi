import { Logger } from '@services'
import { Audio } from 'expo-av'
import { AVPlaybackSource, AVPlaybackStatus } from 'expo-av/src/AV'
import { Sound } from 'expo-av/build/Audio'
const playerInstance = new Audio.Sound()

const loadedSounds = {}
const loadedRemoteSounds: { [key: string]: Sound } = {}
const localSounds: Audio.Sound[] = []

const AudioPlayer = {

  playerInstance,

  load: async (audioUrl: string, isLooping = false, autoPlay = false): Promise<AVPlaybackStatus> => {
    if (!loadedSounds[audioUrl]) {
      loadedSounds[audioUrl] = await playerInstance.loadAsync({ uri: audioUrl }, { shouldPlay: autoPlay, isLooping })
    }
    return loadedSounds[audioUrl]
  },

  loadAndPlayRemote: async (audioUrl: string, loadingKey: string, shouldPlay = true, isLooping = false): Promise<Sound | undefined | null> => {
    if (!loadedRemoteSounds[loadingKey]) {
      const { sound } = await Audio.Sound.createAsync({ uri: audioUrl }, { isLooping })
      if (sound) {
        loadedRemoteSounds[loadingKey] = sound
      }
    }
    if (loadedRemoteSounds[loadingKey]) {
      await loadedRemoteSounds[loadingKey].stopAsync?.()
      await loadedRemoteSounds[loadingKey].setIsLoopingAsync?.(isLooping)
      if (shouldPlay) {
        await loadedRemoteSounds[loadingKey].playAsync?.()
      }
    }
    return loadedRemoteSounds[loadingKey]
  },

  play: (): void => {
    playerInstance.playAsync()
  },

  pause: (): void => {
    playerInstance.pauseAsync()
  },

  stop: (): void => {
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

  setProgressListener: (progressListener: ((status: AVPlaybackStatus) => void) | null): void => {
    playerInstance.setOnPlaybackStatusUpdate(progressListener)
  },

  removeProgressListener: (): void => {
    playerInstance.setOnPlaybackStatusUpdate(null)
  },

  // To Play Local Files (JS Bundle)
  loadLocalAudio: async (audioURL: AVPlaybackSource, isLooping = false): Promise<Sound> => {
    const { sound } = await Audio.Sound.createAsync(audioURL, { isLooping })
    localSounds.push(sound)
    return sound
  }
}

export const ExpoAudioPlayer = AudioPlayer
