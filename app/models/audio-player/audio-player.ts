import { types } from 'mobx-state-tree'

import { withRootStore } from '../../models/extensions/with-root-store'
import { ExpoAudioPlayer } from '@utils'

export const AudioPlayerModel = types
  .model({
    playOnLaunch: types.optional(types.boolean, true)
  })
  .volatile(() => ({
    isPlaying: false,
    title: '',
    totalDuration: 0,
    currentTime: 0,
    forcePause: false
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

    setPlaying: (isPlaying: boolean): void => {
      if (isPlaying !== self.isPlaying) {
        self.isPlaying = isPlaying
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

    checkAudioPlayPauseOnScreen: (currentRouteName: string): void => {
      if (self.rootStore.AppStaticConfigStore.specialThemeAnthemConfigV2?.pauseOnScreens?.includes(currentRouteName)) {
        ExpoAudioPlayer.pauseSound(self.rootStore.AppStaticConfigStore.specialThemeAnthemConfigV2.audioUri)
        self.isPlaying = false
      }
    }

  }))
