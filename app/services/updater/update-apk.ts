import { Linking, NativeModules } from 'react-native'
import * as RNFS from 'react-native-fs'
import { UpdateInfo, Options, Version } from './types'
import { Device } from '@utils'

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

  async checkForUpdate (remoteVersion: Version) {
    return true
  }

  download = async (onProgress: (progress: {progress: number, receivedBytes: number, totalBytes: number}) => void) => {
    if (this.type === 'app-store') {
      return null
    } else {
      const fromUrl = this.info.apk_url
      const toFile = `${RNFS.CachesDirectoryPath}/NewApp.apk`
      const progress = (p) => onProgress && onProgress({
        progress: p.bytesWritten / p.contentLength,
        receivedBytes: p.bytesWritten,
        totalBytes: p.contentLength
      })

      RNUpdateAPK.patchSSLProvider(false, false).catch(() => console.error('Possible SSL Problem'))

      const remotePackage = await RNFS.downloadFile({
        fromUrl,
        toFile,
        progress,
        background: true,
        progressDivider: 1,
      }).promise
      onProgress && onProgress({
        progress: 1,
        receivedBytes: remotePackage.bytesWritten,
        totalBytes: remotePackage.bytesWritten,
      })
      this.localPackage.path = toFile

      return toFile
    }
  }

  install = async () => {
    if (this.type === 'app-store') {
      await Linking.openURL(this.info.apk_url)
    } else {
      const res = await RNUpdateAPK.getApkInfo(this.localPackage.path)
      if (res.signatures[0].thumbprint !== RNUpdateAPK.signatures[0].thumbprint) {
        console.error('The signature thumbprints seem unequal. Install will fail')
        return null
      }

      return RNUpdateAPK.installApk(this.localPackage.path, this.options.provider)
    }
  }
}
