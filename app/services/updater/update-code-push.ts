import codePush, { RemotePackage, LocalPackage } from 'react-native-code-push'

import { UpdateInfo } from './types'

export class UpdaterCodePush {
  public info: UpdateInfo
  private remotePackage: RemotePackage
  private localPackage: LocalPackage

  constructor() {
    this.info = {
      force: true,
      type: 'code-push',
      version: undefined,
      promo: []
    }
    this.remotePackage = null
    this.localPackage = null
  }

  checkForUpdate = async () => {
    const remotePackage = await codePush.checkForUpdate()

    if (!remotePackage || !remotePackage.downloadUrl) {
      return null
    }
    // let promo = []
    // if (remotePackage.description) {
    //   try {
    //     promo = JSON.parse(remotePackage.description)
    //   } catch (error) {
    //     promo = []
    //     console.error(error)
    //   }
    // }
    this.info = Object.assign(this.info, {
      force: remotePackage.isMandatory,
      promo: [],
      version: remotePackage.label,
      size: remotePackage.packageSize
    })

    this.remotePackage = remotePackage

    return this.info
  }

  download = async (onProgress: (progress: number) => void) => {
    const cb = (p) => onProgress && onProgress(p.receivedBytes / p.totalBytes)

    this.localPackage = await this.remotePackage.download(cb)
    onProgress && onProgress(1)

    return this.localPackage
  }

  install = async () => {
    return this.localPackage.install(codePush.InstallMode.IMMEDIATE)
  }
}
