import { Linking, NativeModules } from 'react-native'
import * as RNFS from 'react-native-fs'

import { Device } from '@utils'

import { Logger } from '@baazi-games/rn-services-logger'

import { UpdateInfo, Options, Version } from './types'
import { SemVer } from 'semver'

const RNUpdateAPK = NativeModules.RNUpdateAPK

export interface UpdateAPKVersion {
  version: string
  timestamp: string|number
  bundle: string
  size: string|number
  hash: string
  promo: string[]
  force: boolean
  provider: string
}

export class UpdaterApk {
  public type: string
  public info: UpdateInfo
  private options: Options
  private localPackage: {
    path: string | undefined
  }

  constructor(options: Options, info: UpdateInfo) {
    this.type = (Device.isFree && Device.isRelease) ? 'app-store' : 'server-apk'
    this.info = info
    this.options = options
    this.localPackage = {
      path: undefined
    }

  }

  async checkForUpdate (remoteVersion: SemVer) {
    return true
  }

  download = async (store, installMode?) => {
    if (this.type === 'app-store') {
      return null
    } else {
      const fromUrl = this.info.apk_url
      const toFile = `${RNFS.CachesDirectoryPath}/NewApp.apk`
      const progress = (progress) => {
        store?.AppUpdateStore.setDownloadProgress({
          progress: Math.round(progress.bytesWritten / progress.contentLength * 100),
          receivedBytes: progress.bytesWritten,
          totalBytes: progress.contentLength,
        })
      }

      const remotePackage = await RNFS.downloadFile({
        fromUrl,
        toFile,
        progress,
        background: true,
        progressDivider: 1,
      }).promise

      store.AppUpdateStore.setDownloadProgress({
        progress: 1,
        receivedBytes: remotePackage.bytesWritten,
        totalBytes: remotePackage.bytesWritten,
      })
      this.localPackage.path = toFile

      return toFile
    }
  }

  install = async (installMode: any = "") => {
    if (this.type === 'app-store') {
      await Linking.openURL(this.info.apk_url)
    } else {
      const res = await RNUpdateAPK.getApkInfo(this.localPackage.path)
      if (res.signatures[0].thumbprint !== RNUpdateAPK.signatures[0].thumbprint) {
        Logger.error('The signature thumbprints seem unequal. Install will fail')
        return null
      }

      return RNUpdateAPK.installApk(this.localPackage.path, this.options.provider)
    }
  }
}
