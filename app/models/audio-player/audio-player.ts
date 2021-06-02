import { types } from 'mobx-state-tree'

export const AudioPlayerModel = types
  .model({
  }).volatile(self => ({
    isPlaying: false,
    currentAudioPlaying: '',
    title: '',
    totalDuration: 0,
    currentTime: 0,
    forcePause: false,
    stop: false
  }))
  .actions((self) => ({

    setTitle: (title: string) => {
      if (title !== self.title) {
        self.title = title
      }
    },

    setPlaying: (isPlaying: boolean) => {
      if (isPlaying !== self.isPlaying) {
        self.isPlaying = isPlaying
      }
    },

    setCurrentAudioPlaying: (currentAudioPlaying: string) => {
      if (currentAudioPlaying !== self.currentAudioPlaying) {
        self.currentAudioPlaying = currentAudioPlaying
      }
    },

    setTotalDuration: (totalDuration: number) => {
      if (totalDuration !== self.totalDuration) {
        self.totalDuration = totalDuration
      }
    },

    setCurrentTime: (currentTime: number) => {
      if (currentTime !== self.currentTime) {
        self.currentTime = currentTime
      }
    },

    setForcePause: (forcePause: boolean) => {
      if (forcePause !== self.forcePause) {
        self.forcePause = forcePause
      }
    },

    setStop: (stop: boolean) => {
      if (stop !== self.stop) {
        self.stop = stop
      }
    },
  }))
