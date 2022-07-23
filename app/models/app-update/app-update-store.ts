import { types } from 'mobx-state-tree'

export const AppUpdateModel = types
  .model('AppUpdate')
  .volatile(() => ({
    isDownloading: false,
    isCheckingUpdates: false,
    updateInfo: null,
    downloadProgress: {
      receivedBytes: 0,
      totalBytes: 0,
      progress: 0
    }
  }))
  .actions((self) => ({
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
