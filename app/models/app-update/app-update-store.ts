import { types } from 'mobx-state-tree'
import semverParse from 'semver/functions/parse'
import satisfies from 'semver/functions/satisfies'

import { PACK_VERSION } from '@utils'

export const AppUpdateModel = types
  .model('AppUpdate')
  .volatile(() => ({
    isDownloading: false,
    isCheckingUpdates: false,
    updateInfo: null,
    updateNudgeVisible: false,
    downloadProgress: {
      receivedBytes: 0,
      totalBytes: 0,
      progress: 0
    }
  }))
  .views(self => ({
    get showUpdateNudge() {
      const historyItem = self.updateInfo?.promo?.find((historyItem: any) => {
        if (satisfies(semverParse(historyItem.version).version, `> ${semverParse(PACK_VERSION).version}`)) {
          return historyItem.showUpdateNudge
        }
        return false
      })
      return !!historyItem
    }
  }))
  .actions((self) => ({
    setUpdateNudgeVisible: (value: boolean) => {
      self.updateNudgeVisible = value
    },
    setDownloading: (value: boolean) => {
      if (self.isDownloading !== value) self.isDownloading = value
    },
    setCheckingUpdates: (value: boolean) => {
      if (self.isCheckingUpdates !== value) self.isCheckingUpdates = value
    },
    setDownloadProgress: (value: { receivedBytes: number, totalBytes: number, progress: number}) => {
      if (self.downloadProgress !== value) self.downloadProgress = value
    },
    setUpdateInfo: (value: any) => {
      if (self.updateInfo !== value) self.updateInfo = value
    }
  }))
