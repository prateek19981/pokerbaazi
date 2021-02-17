import { number } from 'mobx-state-tree/dist/internal'
import codePush, { RemotePackage, LocalPackage } from 'react-native-code-push'
import { UpdateInfo, Version, Options } from './types'

export class UpdaterCodePush {
  public type: string
  public info: Version
  private remotePackage: RemotePackage
  private localPackage: LocalPackage

  constructor(options: Options, info: Version) {
    this.type = 'code-push'
    this.info = info
  }

  checkForUpdate = async () => {
    this.remotePackage = await codePush.checkForUpdate()
    return this.remotePackage && this.remotePackage.downloadUrl && this.remotePackage.description === this.info.raw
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

  install = async () => {
    return this.localPackage.install(codePush.InstallMode.IMMEDIATE)
  }
}
