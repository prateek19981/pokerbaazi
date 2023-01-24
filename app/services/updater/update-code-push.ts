import { SemVer } from 'semver'
import semverParse from 'semver/functions/parse'
import satisfies from 'semver/functions/satisfies'

import { UpdateInfo, Options } from './types'

import { CodePush, RemotePackage } from '@utils'

export class UpdaterCodePush {
  private static instance: UpdaterCodePush

  public type: string
  public info: UpdateInfo
  private promisesResolvers = []
  private store = null

  constructor(options: Options, info: UpdateInfo) {
    this.type = 'code-push'
    this.info = info
  }

  public static getInstance(options: Options, info: UpdateInfo) {
    if (!this.instance) {
      this.instance = new UpdaterCodePush(options, info)
    }
    return this.instance
  }

  async checkForUpdate (remoteVersion: SemVer) {
    CodePush.allowRestart()
    const remotePackage:RemotePackage = await CodePush.checkForUpdate()
    if (remotePackage?.downloadUrl) {
      const codePushVersion = semverParse(remotePackage.description)
      return satisfies(codePushVersion.version, `= ${remoteVersion.version}`)
    }
    return false
  }

  downloadProgressCallback = (progress) => {
    this.store?.AppUpdateStore.setDownloadProgress({
      progress: Math.round(100 * progress.receivedBytes / progress.totalBytes),
      receivedBytes: progress.receivedBytes,
      totalBytes: progress.totalBytes,
    })
  }

  syncStatusChangedCallback = (status: CodePush.SyncStatus) => {
    if (![
      CodePush.SyncStatus.SYNC_IN_PROGRESS,
      CodePush.SyncStatus.DOWNLOADING_PACKAGE,
      CodePush.SyncStatus.CHECKING_FOR_UPDATE
    ].includes(status)) {
      this.promisesResolvers.forEach(promisesResolver => promisesResolver())
    }
  }

  download = async (store, installMode = CodePush.InstallMode.IMMEDIATE) => {
    return new Promise((resolve) => {
      this.promisesResolvers.push(resolve)
      this.store = store
      CodePush.sync(
        { installMode },
        this.syncStatusChangedCallback,
        this.downloadProgressCallback
      )
    })
  }

  install = () => {}
}
