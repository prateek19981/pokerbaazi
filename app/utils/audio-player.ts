import { Audio } from 'expo-av'
import { AVPlaybackStatus, AVPlaybackStatusToSet } from 'expo-av/src/AV'
import { SoundObject } from 'expo-av/build/Audio'
import { Logger } from '@services'

const loadedSounds: { [key: string]: SoundObject } = {}
const loadingPromises: { [key: string]: Promise<SoundObject | undefined> } = {}

export const ExpoAudioPlayer = {

  loadSound: async (audioUrl: string | number, autoPlay = true, isLooping = false, options: AVPlaybackStatusToSet = {}): Promise<SoundObject | undefined> => {

    // If already loaded, return existing sound
    if (loadedSounds[audioUrl]?.status?.isLoaded) {
      const soundObject = loadedSounds[audioUrl]
      await soundObject.sound.stopAsync?.()
      await soundObject.sound.setIsLoopingAsync?.(isLooping)
      if (autoPlay) {
        await soundObject.sound.playAsync?.()
      }
      return soundObject
    }

    // If already loading, wait for the existing promise
    if (audioUrl in loadingPromises) {
      const soundObject = await loadingPromises[audioUrl]
      if (soundObject) {
        await soundObject.sound.stopAsync?.()
        await soundObject.sound.setIsLoopingAsync?.(isLooping)
        if (autoPlay) {
          await soundObject.sound.playAsync?.()
        }
      }
      return soundObject
    }

    // Create new loading promise
    const loadPromise = (async (): Promise<SoundObject | undefined> => {
      try {
        const source = typeof audioUrl === 'string' ? { uri: audioUrl } : audioUrl
        const soundObject = await Audio.Sound.createAsync(source, { isLooping, ...(options || {}) })

        if (soundObject.status.isLoaded) {
          loadedSounds[audioUrl] = soundObject
          return soundObject
        } else {
          Logger.error(`ExpoAudioPlayer::loadSound - Failed to load audio: ${audioUrl}`, new Error('Audio not loaded'))
          return undefined
        }
      } catch (error) {
        Logger.error(`ExpoAudioPlayer::loadSound - Error loading audio ${audioUrl}:`, error)
        return undefined
      } finally {
        // Clean up loading promise
        delete loadingPromises[audioUrl]
      }
    })()

    // Store the loading promise
    loadingPromises[audioUrl] = loadPromise

    // Wait for the promise and handle playback
    const soundObject = await loadPromise
    if (soundObject) {
      await soundObject.sound.stopAsync?.()
      await soundObject.sound.setIsLoopingAsync?.(isLooping)
      if (autoPlay) {
        await soundObject.sound.playAsync?.()
      }
    }

    return soundObject
  },

  playSound: async (audioUrl: string | number): Promise<void> => {
    if (loadedSounds[audioUrl]?.sound) {
      await loadedSounds[audioUrl].sound.playAsync?.()
    } else {
      Logger.warn(`ExpoAudioPlayer::playSound - Attempted to play unloaded audio: ${audioUrl}`)
    }
  },

  pauseSound: async (audioUrl: string | number): Promise<void> => {
    if (loadedSounds[audioUrl]?.sound) {
      await loadedSounds[audioUrl].sound.pauseAsync()
    }
  },

  stopSound: async (audioUrl: string | number): Promise<void> => {
    if (loadedSounds[audioUrl]?.sound) {
      await loadedSounds[audioUrl].sound.stopAsync()
    }
  },

  getCurrentSoundStatus: async (audioUrl: string | number): Promise<AVPlaybackStatus | void> => {
    if (loadedSounds[audioUrl]?.sound) {
      return await loadedSounds[audioUrl].sound.getStatusAsync()
    }
  },

  setSoundProgressListener: (audioUrl: string | number, progressListener: ((status: AVPlaybackStatus) => void) | null): void => {
    if (loadedSounds[audioUrl]?.sound) {
      loadedSounds[audioUrl].sound.setOnPlaybackStatusUpdate(progressListener)
    }
  },

  removeSoundProgressListener: (audioUrl: string | number): void => {
    if (loadedSounds[audioUrl]?.sound) {
      loadedSounds[audioUrl].sound.setOnPlaybackStatusUpdate(null)
    }
  },

  pauseAllSounds: async (): Promise<void> => {
    try {
      for (const soundObject of Object.values(loadedSounds)) {
        if (soundObject?.sound) {
          await soundObject.sound.pauseAsync()
        }
      }
    } catch (e) {
      Logger.log('ExpoAudioPlayer::pauseAllSounds - Error in Stopping audio: ', e)
    }
  },

  stopAllSounds: async (): Promise<void> => {
    try {
      for (const soundObject of Object.values(loadedSounds)) {
        if (soundObject?.sound) {
          await soundObject.sound.stopAsync()
        }
      }
    } catch (e) {
      Logger.log('ExpoAudioPlayer::stopAllSounds - Error in Stopping audio: ', e)
    }
  },

  // Clean up a specific sound
  unloadSound: async (audioUrl: string | number): Promise<void> => {
    try {
      if (loadedSounds[audioUrl]?.sound) {
        await loadedSounds[audioUrl].sound.unloadAsync()
        delete loadedSounds[audioUrl]
      }
      // Also clean up any pending loading promise
      delete loadingPromises[audioUrl]
    } catch (e) {
      Logger.log('ExpoAudioPlayer::unloadSound - Error in unloading audio: ', e)
    }
  }
}

export * from 'expo-av/build/Audio'
