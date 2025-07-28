import { types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'

export const AudioPlayerModel = types
  .model({
    playOnLaunch: types.optional(types.boolean, true)
  })
  .volatile(() => ({
    hardAction: undefined as boolean | undefined,
    isPlaying: false,
    title: '',
    totalDuration: 0,
    currentTime: 0,
    forcePause: false,
    playHomeLaunchSound: true
  }))
  .extend(withRootStore)
  .views(self => ({
    get shouldPlayAudio(): boolean {
      return (
        self.isPlaying &&
        !self.forcePause &&
        !self.rootStore.isAppMinimized &&
        self.rootStore.AppStaticConfigStore.specialThemeAnthemConfigV2?.enabled
      )
    }
  }))
  .actions((self) => ({

    setTitle: (title: string): void => {
      if (title !== self.title) {
        self.title = title
      }
    },

    setPlaying: (isPlaying?: boolean): void => {
      if (isPlaying !== self.isPlaying) {
        self.isPlaying = isPlaying ?? self.hardAction ?? true
      }
    },

    setHardAction: (hardAction: boolean): void => {
      if (hardAction !== self.hardAction) {
        self.hardAction = hardAction
      }
    },

    setTotalDuration: (totalDuration: number): void => {
      if (totalDuration !== self.totalDuration) {
        self.totalDuration = totalDuration
      }
    },

    setCurrentTime: (currentTime: number): void => {
      if (currentTime !== self.currentTime) {
        self.currentTime = currentTime
      }
    },

    setForcePause: (forcePause: boolean): void => {
      if (forcePause !== self.forcePause) {
        self.forcePause = forcePause
      }
    },

    setPlayOnLaunch: (value: boolean): void => {
      self.playOnLaunch = value
    },

    setPlayHomeLaunchSound: (value: boolean): void => {
      self.playHomeLaunchSound = value
    }

  }))
