import { types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'

export const AudioPlayerModel = types
  .model({
    playOnLaunch: types.optional(types.boolean, true),
  })
  .volatile(() => ({
    isPlaying: false,
    title: '',
    totalDuration: 0,
    currentTime: 0,
    forcePause: false,
    playHomeLaunchSound: true
  }))
  .extend(withRootStore)
  .views(self => ({
    get shouldPlayAudio() {
      return (
        self.isPlaying &&
        !self.forcePause &&
        !self.rootStore.isAppMinimized &&
        self.rootStore.AppStaticConfigStore.specialThemeAnthemConfig?.enabled
      )
    },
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

    setPlayOnLaunch: (value: boolean) => {
      self.playOnLaunch = value
    },
    setPlayHomeLaunchSound: (value: boolean) => {
      self.playHomeLaunchSound = value
    }

  }))
