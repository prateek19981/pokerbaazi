import { codePush } from '@utils'
import { UpdateInfo, Version, Options } from './types'
import semverParse from 'semver/functions/parse'
import satisfies from 'semver/functions/satisfies'

export class UpdaterCodePush {
  private static instance: UpdaterCodePush

  public type: string
  public info: UpdateInfo
  private remotePackage: codePush.RemotePackage
  private localPackage: codePush.LocalPackage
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

  async checkForUpdate (remoteVersion: Version) {
    this.remotePackage = await codePush.default.checkForUpdate()
    console.log('checkForUpdate=========>', remoteVersion, this.remotePackage)
    if (this.remotePackage?.downloadUrl) {
      const codePushVersion = semverParse(this.remotePackage.description)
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

  syncStatusChangedCallback = (status: codePush.default.SyncStatus) => {
    console.log('syncStatusChangedCallback', { status })
    if (![codePush.default.SyncStatus.SYNC_IN_PROGRESS, codePush.default.SyncStatus.DOWNLOADING_PACKAGE].includes(status)) {
      this.promisesResolvers.forEach(promisesResolver => promisesResolver())
    }
  }

  download = async (store, installMode = codePush.default.InstallMode.IMMEDIATE) => {
    return new Promise((resolve) => {
      this.promisesResolvers.push(resolve)
      console.log('download start')
      this.store = store
      codePush.default.sync(
        { installMode },
        this.syncStatusChangedCallback,
        this.downloadProgressCallback
      )
      console.log('download')
    })
  }

  install = async (installMode = codePush.default.InstallMode.IMMEDIATE) => {
    return this.localPackage.install(installMode)
  }
}
