import { Audio } from 'expo-av'
import { AVPlaybackStatus, AVPlaybackStatusToSet } from 'expo-av/src/AV'
import { SoundObject } from 'expo-av/build/Audio'
import { Logger } from '@services'

const loadedSounds: { [key: string]: SoundObject } = {}

export const ExpoAudioPlayer = {

  loadSound: async (audioUrl: string | number, autoPlay = true, isLooping = false, options: AVPlaybackStatusToSet = {}): Promise<SoundObject | undefined> => {

    if (!loadedSounds[audioUrl]?.status?.isLoaded) {
      const source =  typeof audioUrl === 'string' ? { uri: audioUrl } : audioUrl
      const soundObject  = await Audio.Sound.createAsync(source, { isLooping, ...(options || {}) })
      if (soundObject.status.isLoaded) loadedSounds[audioUrl] = soundObject
    }

    if (loadedSounds[audioUrl]?.sound) {
      await loadedSounds[audioUrl].sound.stopAsync?.()
      await loadedSounds[audioUrl].sound.setIsLoopingAsync?.(isLooping)
      if (autoPlay) {
        await loadedSounds[audioUrl].sound.playAsync?.()
      }
    }
    return loadedSounds[audioUrl]
  },

  playSound: async (audioUrl: string | number): Promise<void> => {
    await loadedSounds[audioUrl].sound.playAsync?.()
  },

  pauseSound: async (audioUrl: string | number): Promise<void> => {
    await loadedSounds[audioUrl]?.sound?.pauseAsync()
  },

  stopSound: async (audioUrl: string | number): Promise<void> => {
    await loadedSounds[audioUrl]?.sound?.stopAsync()
  },

  getCurrentSoundStatus: async (audioUrl: string | number): Promise<AVPlaybackStatus | void> => await loadedSounds[audioUrl]?.sound?.getStatusAsync(),

  setSoundProgressListener: (audioUrl: string | number, progressListener: ((status: AVPlaybackStatus) => void) | null): void => {
    loadedSounds[audioUrl]?.sound?.setOnPlaybackStatusUpdate(progressListener)
  },

  removeSoundProgressListener: (audioUrl: string | number): void => {
    loadedSounds[audioUrl]?.sound?.setOnPlaybackStatusUpdate(null)
  },

  pauseAllSounds: async (): Promise<void> => {
    try {
      for (const soundObject of Object.values(loadedSounds)) {
        await soundObject.sound?.pauseAsync()
      }
    } catch (e) {
      Logger.log('Error in Stopping audio: ', e)
    }
  },

  stopAllSounds: async (): Promise<void> => {
    try {
      for (const soundObject of Object.values(loadedSounds)) {
        await soundObject.sound?.stopAsync()
      }
    } catch (e) {
      Logger.log('Error in Stopping audio: ', e)
    }
  }
}

export * from 'expo-av/build/Audio'
