import { codePush } from '@utils'
import { UpdateInfo, Version, Options } from './types'
import semverParse from 'semver/functions/parse'
import satisfies from 'semver/functions/satisfies'

export class UpdaterCodePush {
  public type: string
  public info: UpdateInfo
  private remotePackage: codePush.RemotePackage
  private localPackage: codePush.LocalPackage

  constructor(options: Options, info: UpdateInfo) {
    this.type = 'code-push'
    this.info = info
  }

  async checkForUpdate (remoteVersion: Version) {
    this.remotePackage = await codePush.default.checkForUpdate()
    if (this.remotePackage?.downloadUrl) {
      const codePushVersion = semverParse(this.remotePackage.description)
      return satisfies(codePushVersion.version, `= ${remoteVersion.version}`)
    }
    return false
  }

  download = async (onProgress: (progress: {progress: number, receivedBytes: number, totalBytes: number}) => void) => {
    const cb = (p) => onProgress && onProgress({
      progress: p.receivedBytes / p.totalBytes,
      receivedBytes: p.receivedBytes,
      totalBytes: p.totalBytes
    })

    this.localPackage = await this.remotePackage.download(cb)
    onProgress && onProgress({
      progress: 1,
      receivedBytes: this.remotePackage.packageSize,
      totalBytes: this.remotePackage.packageSize
    })

    return this.localPackage
  }

  install = async (installMode = codePush.default.InstallMode.IMMEDIATE) => {
    return this.localPackage.install(installMode)
  }
}
